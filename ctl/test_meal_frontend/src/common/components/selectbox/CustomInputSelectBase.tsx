/**
 * @file 검토 담당자 등 멀티 선택 셀렉트 UI 코어
 * @description CustomInputSelectPublish 마크업·동작 정본 — Base / C / Uc 가 공유
 * @see CustomInputSelectPublish.tsx
 */
import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import TotalBtn from '../button/TotalBtn';

export interface MultiSelectOption {
  value: string;
  label: string;
  subLabel?: string;
  description?: string;
  disabled?: boolean;
}

export interface CustomInputSelectBaseProps {
  options: MultiSelectOption[];
  value: string[];
  onChange?: (values: string[]) => void;
  onSearch?: (query: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  className?: string;
  /** `.multi-select` 루트 전용 추가 클래스 — className 과 병행 사용 */
  multiClassName?: string;
  selectLabel?: string;
  disabled?: boolean;
  /** true: 단일 선택 — chip 미표시, 트리거에 선택 라벨 표시 */
  single?: boolean;
  /** true: 입력 중 필터 없음 — 검색 버튼(또는 Enter) 시에만 목록 필터 */
  searchOnSubmit?: boolean;
  renderOption?: (
    option: MultiSelectOption,
    state: { selected: boolean; active: boolean },
  ) => React.ReactNode;
  renderChip?: (
    option: MultiSelectOption,
    remove: () => void,
  ) => React.ReactNode;
  /** portal 팝업 z-index — 모달 내부 사용 시 getModalZIndex(depth)+α 권장 */
  popupZIndex?: number;
}

const SEARCH_HEADER_H = 41;
const OPTION_H = 32;
const MAX_LIST_H = 240;

const selectInstances = new Set<() => void>();

/** 멀티 선택 셀렉트 — value는 항상 부모(또는 래퍼)에서 전달 */
export const CustomInputSelectBase: React.FC<CustomInputSelectBaseProps> = ({
  options,
  value,
  onChange,
  onSearch,
  placeholder = '선택하세요.',
  searchPlaceholder = '이름/아이디/부서',
  className = '',
  multiClassName = '',
  selectLabel = '',
  disabled = false,
  single = false,
  searchOnSubmit = false,
  renderOption,
  renderChip,
  popupZIndex,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearchQuery, setAppliedSearchQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);
  const [optionsPosition, setOptionsPosition] = useState<{
    top: number;
    left: number;
    width: number;
    direction: 'up' | 'down';
  } | null>(null);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const baseId = useId();
  const listboxId = `${baseId}-listbox`;
  const labelId = `${baseId}-label`;
  const getOptionId = (index: number) => `${baseId}-option-${index}`;

  const closeThisSelect = () => {
    setIsOpen(false);
    setOptionsPosition(null);
    setActiveIndex(-1);
  };

  const openSelect = () => {
    if (disabled) return;
    selectInstances.forEach((closeFn) => closeFn());
    setSearchQuery('');
    setAppliedSearchQuery('');
    setActiveIndex(-1);
    setOptionsPosition(null);
    setIsOpen(true);
  };

  const commit = (next: string[]) => {
    onChange?.(next);
  };

  const toggleValue = (val: string) => {
    if (single) {
      const next = value.length === 1 && value[0] === val ? [] : [val];
      commit(next);
      closeThisSelect();
      return;
    }

    const next = value.includes(val)
      ? value.filter((v) => v !== val)
      : [...value, val];
    commit(next);
  };

  const removeValue = (val: string) => commit(value.filter((v) => v !== val));

  /** searchOnSubmit 이면 검색 버튼으로 확정된 키워드만 필터에 사용 */
  const handleSearchSubmit = () => {
    const query = searchQuery.trim();
    if (searchOnSubmit) {
      setAppliedSearchQuery(query);
    }
    onSearch?.(query);
  };

  const filteredOptions = useMemo(() => {
    const filterSource = searchOnSubmit ? appliedSearchQuery : searchQuery;
    const q = filterSource.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) =>
      [o.label, o.subLabel, o.description, o.value]
        .filter(Boolean)
        .some((t) => (t as string).toLowerCase().includes(q)),
    );
  }, [options, searchQuery, appliedSearchQuery, searchOnSubmit]);

  const selectedOptions = useMemo(
    () =>
      value
        .map((v) => options.find((o) => o.value === v))
        .filter(Boolean) as MultiSelectOption[],
    [value, options],
  );

  const selectedSingleOption = single ? selectedOptions[0] : undefined;

  const triggerLabel = selectedSingleOption ? (
    <>
      {selectedSingleOption.label}
      {selectedSingleOption.subLabel && (
        <span className='t-grey'> · {selectedSingleOption.subLabel}</span>
      )}
    </>
  ) : (
    placeholder
  );

  const getScrollableParents = (element: HTMLElement | null): HTMLElement[] => {
    const parents: HTMLElement[] = [];
    let current = element?.parentElement;
    while (current) {
      const style = window.getComputedStyle(current);
      if (
        ['auto', 'scroll'].includes(style.overflow) ||
        ['auto', 'scroll'].includes(style.overflowY)
      ) {
        parents.push(current);
      }
      current = current.parentElement;
    }
    return parents;
  };

  useEffect(() => {
    selectInstances.add(closeThisSelect);

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const inPopup = (target as Element).closest?.('.multi-select__popup');
      const inWrapper = wrapperRef.current?.contains(target);
      if (!inPopup && !inWrapper) {
        selectInstances.forEach((closeFn) => closeFn());
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      selectInstances.delete(closeThisSelect);
      document.removeEventListener('mousedown', handleClickOutside);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const calc = () => {
      if (!triggerRef.current) return;
      const rect = triggerRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const popupH =
        SEARCH_HEADER_H + Math.min(options.length * OPTION_H, MAX_LIST_H) + 8;
      const spaceBelow = vh - rect.bottom;
      const spaceAbove = rect.top;
      const direction =
        spaceBelow < popupH && spaceAbove >= popupH ? 'up' : 'down';
      const top =
        direction === 'down' ? rect.bottom + 4 : rect.top - popupH - 4;
      setOptionsPosition({
        top,
        left: rect.left,
        width: rect.width,
        direction,
      });
    };

    requestAnimationFrame(calc);
    window.addEventListener('resize', calc);
    window.addEventListener('scroll', calc, { passive: true });
    const parents = getScrollableParents(triggerRef.current);
    parents.forEach((p) =>
      p.addEventListener('scroll', calc, { passive: true }),
    );

    const focusTimer = setTimeout(() => searchInputRef.current?.focus(), 0);

    return () => {
      window.removeEventListener('resize', calc);
      window.removeEventListener('scroll', calc);
      parents.forEach((p) => p.removeEventListener('scroll', calc));
      clearTimeout(focusTimer);
    };
  }, [isOpen, options.length]);

  useEffect(() => {
    if (isOpen && activeIndex >= 0) {
      document
        .getElementById(getOptionId(activeIndex))
        ?.scrollIntoView({ block: 'nearest' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, isOpen]);

  useEffect(() => {
    setActiveIndex(-1);
  }, [searchQuery, appliedSearchQuery, searchOnSubmit]);

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (['Enter', ' ', 'ArrowDown'].includes(e.key)) {
      e.preventDefault();
      if (!isOpen) openSelect();
    } else if (e.key === 'Escape' && isOpen) {
      e.preventDefault();
      closeThisSelect();
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, filteredOptions.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
        break;
      case 'Enter':
        e.preventDefault();
        if (activeIndex >= 0 && filteredOptions[activeIndex]) {
          toggleValue(filteredOptions[activeIndex].value);
        } else {
          handleSearchSubmit();
        }
        break;
      case 'Escape':
        e.preventDefault();
        closeThisSelect();
        triggerRef.current?.focus();
        break;
      default:
        break;
    }
  };

  return (
    <div
      ref={wrapperRef}
      className={`multi-select ${single ? 'multi-select--single' : ''} ${isOpen ? 'open' : ''} ${className} ${
        optionsPosition?.direction === 'up' ? 'direction-up' : 'direction-down'
      } ${disabled ? 'disabled' : ''}`}
    >
      <div
        ref={triggerRef}
        className={`multi-select__trigger ${multiClassName}`}
        role='combobox'
        tabIndex={disabled ? -1 : 0}
        aria-haspopup='listbox'
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-disabled={disabled || undefined}
        aria-labelledby={selectLabel ? labelId : undefined}
        aria-label={!selectLabel ? placeholder : undefined}
        onClick={() => (isOpen ? closeThisSelect() : openSelect())}
        onKeyDown={handleTriggerKeyDown}
      >
        <div className='multi-select__trigger-inner'>
          {selectLabel && (
            <span className='select-label' id={labelId}>
              {selectLabel}
            </span>
          )}
          <span
            className={`multi-select__placeholder ${
              single && selectedSingleOption ? 'has-value' : ''
            }`}
          >
            {triggerLabel}
          </span>
        </div>

        <svg
          width='18'
          height='18'
          viewBox='0 0 18 18'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
          aria-hidden='true'
        >
          <path
            d='M16.5 5.5L9 12.5L1.5 5.5'
            stroke='#555555'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>
      </div>

      {!single && selectedOptions.length > 0 && (
        <div className='multi-select__chips'>
          {selectedOptions.map((opt) =>
            renderChip ? (
              <React.Fragment key={opt.value}>
                {renderChip(opt, () => removeValue(opt.value))}
              </React.Fragment>
            ) : (
              <div className='multi-select__chip' key={opt.value}>
                <span className='flex_row_center g-4px '>
                  {opt.label}
                  {opt.subLabel && (
                    <span className='t-grey'> · {opt.subLabel}</span>
                  )}
                </span>
              </div>
            ),
          )}
        </div>
      )}

      {isOpen &&
        optionsPosition &&
        ReactDOM.createPortal(
          <div
            className='multi-select__popup'
            style={{
              top: `${optionsPosition.top}px`,
              left: `${optionsPosition.left}px`,
              width: `${optionsPosition.width}px`,
              ...(popupZIndex != null ? { zIndex: popupZIndex } : {}),
            }}
          >
            <div className='multi-select__search'>
              <input
                ref={searchInputRef}
                type='text'
                value={searchQuery}
                placeholder={searchPlaceholder}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                className='my_input'
              />
              <TotalBtn
                btnText='검색'
                className='color2 search h-32px'
                onClick={handleSearchSubmit}
              />
            </div>

            <div
              className='multi-select__list scroll'
              role='listbox'
              id={listboxId}
              aria-multiselectable={single ? undefined : true}
              tabIndex={-1}
            >
              {filteredOptions.length === 0 ? (
                <div className='multi-select__empty'>검색 결과가 없습니다.</div>
              ) : (
                filteredOptions.map((option, index) => {
                  const selected = value.includes(option.value);
                  const active = index === activeIndex;
                  return (
                    <div
                      key={option.value}
                      id={getOptionId(index)}
                      role='option'
                      aria-selected={selected}
                      className={`multi-select__option ${
                        selected ? 'selected' : ''
                      } ${active ? 'active' : ''} ${
                        option.disabled ? 'disabled' : ''
                      }`}
                      onClick={() =>
                        !option.disabled && toggleValue(option.value)
                      }
                      onMouseEnter={() => setActiveIndex(index)}
                    >
                      {!single && (
                        <input
                          type='checkbox'
                          className='my_checkbox'
                          checked={selected}
                          readOnly
                          tabIndex={-1}
                        />
                      )}
                      {renderOption ? (
                        renderOption(option, { selected, active })
                      ) : (
                        <>
                          <span className='multi-select__option-main'>
                            <span className='ms-label'>{option.label}</span>
                            {option.subLabel && (
                              <span className='ms-sub'>
                                · {option.subLabel}
                              </span>
                            )}
                          </span>
                          {option.description && (
                            <span className='multi-select__option-desc'>
                              {option.description}
                            </span>
                          )}
                        </>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};
