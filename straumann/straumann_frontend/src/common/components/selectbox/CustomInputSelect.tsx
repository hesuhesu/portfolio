import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';

interface SimpleSelectProps {
  options: Array<{ value: string; label: string; isCustomInput?: boolean }>;
  defaultValue?: string;
  onSelect?: (value: string) => void;
  placeholder?: string;
  className?: string;
  selectLabel?: string;
  disabled?: boolean;
}

const selectInstances = new Set<() => void>();

const CustomInputSelect: React.FC<SimpleSelectProps> = ({
  options,
  defaultValue = '',
  onSelect,
  placeholder = '',
  className = '',
  selectLabel = '',
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(defaultValue);
  const [inputValue, setInputValue] = useState('');
  const [filteredOptions, setFilteredOptions] = useState(options);
  const [optionsPosition, setOptionsPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
    direction: 'down' as 'up' | 'down',
  });
  const selectRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  // close 콜백이 마운트 시점 클로저를 쓰므로, 최신 선택값을 ref로 유지
  const selectedValueRef = useRef(selectedValue);
  const optionsRef = useRef(options);

  useEffect(() => {
    selectedValueRef.current = selectedValue;
  }, [selectedValue]);

  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  const restoreSelectedLabel = () => {
    const opts = optionsRef.current;
    const val = selectedValueRef.current;
    const selectedOption = opts.find((opt) => opt.value === val);
    if (selectedOption) {
      setInputValue(selectedOption.label);
    } else if (!val) {
      setInputValue('');
    }
  };

  // 현재 셀렉트박스 닫기 — 검색 중 입력이면 선택 라벨로 되돌림
  const closeThisSelect = () => {
    setIsOpen(false);
    restoreSelectedLabel();
  };

  // 컴포넌트 마운트/언마운트 시 인스턴스 관리
  useEffect(() => {
    selectInstances.add(closeThisSelect);

    return () => {
      selectInstances.delete(closeThisSelect);
    };
  }, []);

  // 초기값 설정 및 input 값 업데이트
  useEffect(() => {
    const selectedOption = options.find((opt) => opt.value === defaultValue);
    if (selectedOption) {
      setSelectedValue(defaultValue);
      setInputValue(selectedOption.label);
    } else if (defaultValue) {
      setSelectedValue(defaultValue);
      setInputValue(defaultValue);
    }
  }, [defaultValue, options]);

  // 옵션 필터링 — 선택값 라벨과 동일하면 전체 목록 표시 (재검색 편의)
  useEffect(() => {
    const selectedLabel =
      options.find((opt) => opt.value === selectedValue)?.label ?? '';
    const trimmed = inputValue.trim();
    const isBrowsingAll =
      trimmed === '' ||
      trimmed === '선택' ||
      trimmed === selectedLabel;

    if (isBrowsingAll) {
      setFilteredOptions(options);
    } else {
      const filtered = options.filter((option) =>
        option.label.toLowerCase().includes(inputValue.toLowerCase()),
      );
      setFilteredOptions(filtered);
    }
  }, [inputValue, options, selectedValue]);
  // 스크롤 가능한 부모 요소들을 찾는 헬퍼 함수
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

  /** 포지션 계산 및 외부 클릭 감지 */
  useEffect(() => {
    const calculateOptionsPosition = () => {
      if (triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        // 옵션 목록의 예상 높이 (평균 옵션 높이 * 옵션 개수)
        const optionHeight = 43;
        const optionsHeight = Math.min(
          filteredOptions.length * optionHeight,
          200,
        );

        // 아래쪽 공간이 충분한지 확인
        const spaceBelow = viewportHeight - rect.bottom;
        const spaceAbove = rect.top;

        const direction =
          spaceBelow < optionsHeight && spaceAbove >= optionsHeight
            ? 'up'
            : 'down';

        let top;
        if (direction === 'down') {
          top = rect.bottom;
        } else {
          top = rect.top - optionsHeight;
        }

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
        selectInstances.forEach((closeFn) => {
          closeFn();
        });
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
      calculateOptionsPosition();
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
  }, [isOpen, filteredOptions.length]);

  const handleSelect = (value: string, label: string) => {
    setSelectedValue(value);
    setInputValue(label);
    onSelect?.(value);
    setIsOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);

    // 입력값이 변경되면 드롭다운 열기
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  const handleInputFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.stopPropagation(); // 부모 요소의 onClick 이벤트 버블링 방지
    if (!isOpen) {
      setIsOpen(true);
    }
    // 포커스 시 전체 선택 → 바로 타이핑하면 검색어로 교체
    requestAnimationFrame(() => {
      e.target.select();
    });
  };

  const handleInputClick = (e: React.MouseEvent<HTMLInputElement>) => {
    e.stopPropagation(); // 부모 요소의 onClick 이벤트 버블링 방지
    if (!isOpen) {
      setIsOpen(true);
    }
    requestAnimationFrame(() => {
      inputRef.current?.select();
    });
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && filteredOptions.length > 0) {
      // 첫 번째 옵션 선택
      handleSelect(filteredOptions[0].value, filteredOptions[0].label);
    } else if (e.key === 'Escape') {
      closeThisSelect();
    }
  };

  const handleTriggerClick = () => {
    if (isOpen) {
      closeThisSelect();
      return;
    }
    setIsOpen(true);
    // input에 포커스 주기
    setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 0);
  };

  return (
    <div
      ref={selectRef}
      className={`simple-select ${isOpen ? 'open' : ''} ${className} ${
        optionsPosition.direction === 'up' ? 'direction-up' : 'direction-down'
      } ${disabled ? 'disabled' : ''}`}
    >
      <div
        ref={triggerRef}
        className='simple-select__trigger'
        onClick={handleTriggerClick}
      >
        <div className='flex_row_center'>
          <div className='select-label'>
            <span>{selectLabel}</span>
          </div>
          <input
            ref={inputRef}
            type='text'
            className='select-input'
            value={inputValue}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            onClick={handleInputClick}
            onKeyDown={handleInputKeyDown}
            placeholder={placeholder}
            disabled={disabled}
          />
        </div>

        <span className='simple-select__arrow' />
      </div>

      {isOpen &&
        ReactDOM.createPortal(
          <div
            className='simple-select__options'
            style={{
              top: `${optionsPosition.top}px`,
              left: `${optionsPosition.left}px`,
              width: `${optionsPosition.width}px`,
            }}
          >
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <div
                  key={option.value}
                  className={`simple-select__option ${
                    option.value === selectedValue ? 'selected' : ''
                  } ${option.isCustomInput ? 'custom-input-option' : ''}`}
                  onClick={() => handleSelect(option.value, option.label)}
                >
                  {option.isCustomInput ? <></> : option.label}
                </div>
              ))
            ) : (
              <div className='simple-select__option no-results'>
                검색 결과가 없습니다.
              </div>
            )}
          </div>,
          document.body,
        )}
    </div>
  );
};

export default CustomInputSelect;
