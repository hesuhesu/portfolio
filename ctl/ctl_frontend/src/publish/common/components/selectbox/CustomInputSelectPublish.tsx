import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import TotalBtnPublish from '../button/TotalBtnPublish';

export interface MultiSelectOption {
  value: string;
  label: string; // 메인 라벨 (예: 김지훈)
  subLabel?: string; // 부가 라벨 (예: 팀장)
  description?: string; // 우측 설명 (예: 플랫폼 개발팀)
  disabled?: boolean;
}

interface CustomMultiSelectProps {
  options: MultiSelectOption[];
  value?: string[]; // controlled
  defaultValue?: string[]; // uncontrolled
  onChange?: (values: string[]) => void;
  onSearch?: (query: string) => void; // 검색 버튼 클릭/Enter 시 (서버 검색 등)
  placeholder?: string;
  searchPlaceholder?: string;
  className?: string;
  selectLabel?: string;
  disabled?: boolean;
  renderOption?: (
    option: MultiSelectOption,
    state: { selected: boolean; active: boolean },
  ) => React.ReactNode;
  renderChip?: (
    option: MultiSelectOption,
    remove: () => void,
  ) => React.ReactNode;
}

const SEARCH_HEADER_H = 41;
const OPTION_H = 32;
const MAX_LIST_H = 240;

const selectInstances = new Set<() => void>();

const CustomInputSelectPublish: React.FC<CustomMultiSelectProps> = ({
  options,
  value,
  defaultValue = [],
  onChange,
  onSearch,
  placeholder = '선택하세요.',
  searchPlaceholder = '이름/아이디/부서',
  className = '',
  selectLabel = '',
  disabled = false,
  renderOption,
  renderChip,
}) => {
  const isControlled = value !== undefined;
  const [internalValues, setInternalValues] = useState<string[]>(defaultValue);
  const selectedValues = isControlled ? value! : internalValues;

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);
  const [optionsPosition, setOptionsPosition] = useState<{
    top: number;
    bottom?: number;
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
    selectInstances.forEach((closeFn) => closeFn()); // 다른 셀렉트 닫기
    setSearchQuery('');
    setActiveIndex(-1);
    setOptionsPosition(null);
    setIsOpen(true);
  };

  // ----- 선택값 처리 -----
  const commit = (next: string[]) => {
    if (!isControlled) setInternalValues(next);
    onChange?.(next);
  };
  const toggleValue = (val: string) => {
    const next = selectedValues.includes(val)
      ? selectedValues.filter((v) => v !== val)
      : [...selectedValues, val];
    commit(next);
  };
  const removeValue = (val: string) =>
    commit(selectedValues.filter((v) => v !== val));

  // 검색 필터 (이름/직급/부서/value)
  const filteredOptions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) =>
      [o.label, o.subLabel, o.description, o.value]
        .filter(Boolean)
        .some((t) => (t as string).toLowerCase().includes(q)),
    );
  }, [options, searchQuery]);

  // 칩으로 보여줄 선택 옵션
  const selectedOptions = useMemo(
    () =>
      selectedValues
        .map((v) => options.find((o) => o.value === v))
        .filter(Boolean) as MultiSelectOption[],
    [selectedValues, options],
  );

  // ----- 스크롤 가능한 부모 추적 -----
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

  // ----- 마운트: 외부 클릭 닫기 + 인스턴스 등록 -----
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

  // ----- 열렸을 때: 위치 계산 + 스크롤/리사이즈 추적 -----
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

  // 하이라이트 옵션 보이도록 스크롤
  useEffect(() => {
    if (isOpen && activeIndex >= 0) {
      document
        .getElementById(getOptionId(activeIndex))
        ?.scrollIntoView({ block: 'nearest' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, isOpen]);

  // 검색어 바뀌면 하이라이트 초기화
  useEffect(() => {
    setActiveIndex(-1);
  }, [searchQuery]);

  // ----- 키보드 -----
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
          onSearch?.(searchQuery);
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
      className={`multi-select ${isOpen ? 'open' : ''} ${className} ${
        optionsPosition?.direction === 'up' ? 'direction-up' : 'direction-down'
      } ${disabled ? 'disabled' : ''}`}
    >
      {/* 트리거 (선택값은 여기 안 들어감, placeholder 유지) */}
      <div
        ref={triggerRef}
        className='multi-select__trigger'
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
          <span className='multi-select__placeholder'>{placeholder}</span>
        </div>

        <svg
          width='18'
          height='18'
          viewBox='0 0 18 18'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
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

      {/* 선택된 옵션 = 트리거 밑에 칩으로 나열 */}
      {selectedOptions.length > 0 && (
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

      {/* 팝업 (포털) */}
      {isOpen &&
        optionsPosition &&
        ReactDOM.createPortal(
          <div
            className='multi-select__popup'
            style={{
              top: `${optionsPosition.top}px`,
              left: `${optionsPosition.left}px`,
              width: `${optionsPosition.width}px`,
            }}
          >
            {/* 검색 헤더 */}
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
              <TotalBtnPublish
                btnText='검색'
                className='color2 search h-32px'
                onClick={() => onSearch?.(searchQuery)}
              />
            </div>

            {/* 옵션 리스트 */}
            <div
              className='multi-select__list scroll'
              role='listbox'
              id={listboxId}
              aria-multiselectable='true'
              tabIndex={-1}
            >
              {filteredOptions.length === 0 ? (
                <div className='multi-select__empty'>검색 결과가 없습니다.</div>
              ) : (
                filteredOptions.map((option, index) => {
                  const selected = selectedValues.includes(option.value);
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
                      <input
                        type='checkbox'
                        className='my_checkbox'
                        checked={selected}
                        readOnly
                        tabIndex={-1}
                      />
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

export default CustomInputSelectPublish;
