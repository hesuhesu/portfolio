import React, { useEffect, useId, useRef, useState } from 'react';
import ReactDOM from 'react-dom';

interface SimpleSelectProps {
  options: Array<{ value: string; label: string; isCustomInput?: boolean }>;
  /** controlled 모드 — 부모 state가 표시값의 단일 출처 (확인 전 UI 변경 방지) */
  value?: string;
  defaultValue?: string;
  onSelect?: (value: string) => void;
  placeholder?: string;
  className?: string;
  selectLabel?: string;
  disabled?: boolean;
}

const selectInstances = new Set<() => void>();

const CustomSelectPublish: React.FC<SimpleSelectProps> = ({
  options,
  value,
  defaultValue = '',
  onSelect,
  placeholder = '',
  className = '',
  selectLabel = '',
  disabled = false,
}) => {
  const isControlled = value !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const selectedValue = isControlled ? (value ?? '') : uncontrolledValue;
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1); // 키보드 하이라이트 위치
  const [optionsPosition, setOptionsPosition] = useState<{
    top: number;
    left: number;
    width: number;
    direction: 'up' | 'down';
  } | null>(null);
  const selectRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  // 고유 id (라벨/리스트박스/옵션 연결용)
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
    setOptionsPosition(null);
    const selectedIdx = options.findIndex((o) => o.value === selectedValue);
    setActiveIndex(selectedIdx >= 0 ? selectedIdx : 0);
    setIsOpen(true);
  };

  useEffect(() => {
    selectInstances.add(closeThisSelect);
    return () => {
      selectInstances.delete(closeThisSelect);
    };
  }, []);

  // uncontrolled: defaultValue 변경 시(리마운트·외부 동기화) 표시값 맞춤
  useEffect(() => {
    if (!isControlled) {
      setUncontrolledValue(defaultValue);
    }
  }, [defaultValue, isControlled]);

  const getScrollableParents = (element: HTMLElement | null): HTMLElement[] => {
    const parents: HTMLElement[] = [];
    let current = element?.parentElement;

    while (current) {
      const style = window.getComputedStyle(current);
      const isScrollable =
        style.overflow === 'auto' ||
        style.overflow === 'scroll' ||
        style.overflowY === 'auto' ||
        style.overflowY === 'scroll';

      if (isScrollable) {
        parents.push(current);
      }

      current = current.parentElement;
    }

    return parents;
  };

  useEffect(() => {
    const calculateOptionsPosition = () => {
      if (triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        const optionHeight = 43;
        const optionsHeight = Math.min(options.length * optionHeight, 200);

        const spaceBelow = viewportHeight - rect.bottom;
        const spaceAbove = rect.top;

        const direction =
          spaceBelow < optionsHeight && spaceAbove >= optionsHeight
            ? 'up'
            : 'down';

        const top =
          direction === 'down' ? rect.bottom : rect.top - optionsHeight;

        setOptionsPosition({
          top,
          left: rect.left,
          width: rect.width,
          direction,
        });
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      const isOptionsClick = target.closest('.simple-select__options');
      const isTriggerClick = target.closest('.simple-select__trigger');
      if (!isOptionsClick && !isTriggerClick) {
        selectInstances.forEach((closeFn) => closeFn());
      } else if (isTriggerClick && !triggerRef.current?.contains(target)) {
        closeThisSelect();
      }
    };

    const handleScroll = () => {
      if (isOpen) {
        calculateOptionsPosition();
      }
    };

    if (isOpen) {
      requestAnimationFrame(calculateOptionsPosition);
      window.addEventListener('resize', calculateOptionsPosition);
      window.addEventListener('scroll', handleScroll, { passive: true });

      const scrollableParents = getScrollableParents(triggerRef.current);
      scrollableParents.forEach((parent) => {
        parent.addEventListener('scroll', handleScroll, { passive: true });
      });
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', calculateOptionsPosition);
      window.removeEventListener('scroll', handleScroll);

      if (isOpen && triggerRef.current) {
        const scrollableParents = getScrollableParents(triggerRef.current);
        scrollableParents.forEach((parent) => {
          parent.removeEventListener('scroll', handleScroll);
        });
      }
    };
  }, [isOpen, options.length]);

  // 하이라이트된 옵션을 보이는 영역으로 스크롤
  useEffect(() => {
    if (isOpen && activeIndex >= 0) {
      document
        .getElementById(getOptionId(activeIndex))
        ?.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, isOpen]);

  const handleSelect = (nextValue: string) => {
    // controlled: 부모 state 갱신(확인 후)까지 표시값 유지
    if (!isControlled) {
      setUncontrolledValue(nextValue);
    }
    onSelect?.(nextValue);
    closeThisSelect();
    triggerRef.current?.focus(); // 선택 후 포커스 복귀
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;

    switch (e.key) {
      case 'Enter':
      case ' ': // Space
        e.preventDefault();
        if (!isOpen) openSelect();
        else if (activeIndex >= 0) handleSelect(options[activeIndex].value);
        break;
      case 'ArrowDown':
        e.preventDefault();
        if (!isOpen) openSelect();
        else setActiveIndex((i) => Math.min(i + 1, options.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (!isOpen) openSelect();
        else setActiveIndex((i) => Math.max(i - 1, 0));
        break;
      case 'Home':
        if (isOpen) {
          e.preventDefault();
          setActiveIndex(0);
        }
        break;
      case 'End':
        if (isOpen) {
          e.preventDefault();
          setActiveIndex(options.length - 1);
        }
        break;
      case 'Escape':
        if (isOpen) {
          e.preventDefault();
          closeThisSelect();
        }
        break;
      case 'Tab':
        if (isOpen) closeThisSelect(); // 포커스 이동 시 닫기
        break;
      default:
        break;
    }
  };

  const selectedLabel =
    options.find((opt) => opt.value === selectedValue)?.label || placeholder;

  return (
    <div
      ref={selectRef}
      className={`simple-select ${isOpen ? 'open' : ''} ${className} ${
        optionsPosition?.direction === 'up' ? 'direction-up' : 'direction-down'
      } ${disabled ? 'disabled' : ''}`}
    >
      <div
        ref={triggerRef}
        className='simple-select__trigger'
        role='combobox'
        tabIndex={disabled ? -1 : 0}
        aria-haspopup='listbox'
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-disabled={disabled || undefined}
        aria-labelledby={selectLabel ? labelId : undefined}
        aria-label={!selectLabel ? placeholder || undefined : undefined}
        aria-activedescendant={
          isOpen && activeIndex >= 0 ? getOptionId(activeIndex) : undefined
        }
        onClick={() => {
          if (disabled) return;
          if (isOpen) closeThisSelect();
          else openSelect();
        }}
        onKeyDown={handleKeyDown}
      >
        <div className='flex_row_center'>
          {selectLabel && (
            <div className='select-label' id={labelId}>
              <span>{selectLabel}</span>
            </div>
          )}
          <span>{selectedLabel}</span>
        </div>
        <span className='simple-select__arrow' aria-hidden='true' />
      </div>

      {isOpen &&
        optionsPosition &&
        ReactDOM.createPortal(
          <div
            className='simple-select__options'
            role='listbox'
            id={listboxId}
            tabIndex={-1}
            aria-labelledby={selectLabel ? labelId : undefined}
            style={{
              top: `${optionsPosition.top}px`,
              left: `${optionsPosition.left}px`,
              width: `${optionsPosition.width}px`,
            }}
          >
            {options.map((option, index) => {
              const isSelected = option.value === selectedValue;
              const isActive = index === activeIndex;
              return (
                <div
                  key={option.value}
                  id={getOptionId(index)}
                  role='option'
                  aria-selected={isSelected}
                  aria-label={option.isCustomInput ? option.label : undefined}
                  className={`simple-select__option ${
                    isSelected ? 'selected' : ''
                  } ${isActive ? 'active' : ''} ${
                    option.isCustomInput ? 'custom-input-option' : ''
                  }`}
                  onClick={() => handleSelect(option.value)}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  {option.isCustomInput ? <></> : option.label}
                </div>
              );
            })}
          </div>,
          document.body,
        )}
    </div>
  );
};

export default CustomSelectPublish;
