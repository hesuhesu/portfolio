import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { Control, Controller } from 'react-hook-form';

interface SimpleSelectProps {
  name: string;
  control: Control<any>;
  options: Array<{ value: string; label: string; isCustomInput?: boolean }>;
  rules?: any;
  placeholder?: string;
  className?: string;
  searchAble?: boolean;
  disabled?: boolean;
  selectLabel?: string;
}

// 전역으로 모든 셀렉트박스 인스턴스를 관리
const selectInstances = new Set<() => void>();

const CustomSelectUc: React.FC<SimpleSelectProps> = ({
  name,
  control,
  rules,
  options,
  placeholder = '',
  className = '',
  searchAble = false,
  disabled = false,
  selectLabel,
}) => {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [optionsPosition, setOptionsPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
    direction: 'down' as 'up' | 'down',
  });

  const selectRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  const filteredOptions = options?.filter((opt) =>
    opt?.label?.toLowerCase().includes(search.toLowerCase()),
  );

  // 다른 셀렉트박스 닫기 함수
  const closeOtherSelects = () => {
    selectInstances.forEach((closeFn) => {
      if (closeFn !== closeThisSelect) {
        closeFn();
      }
    });
  };

  // 현재 셀렉트박스 닫기 함수
  const closeThisSelect = () => {
    setIsOpen(false);
  };

  // 컴포넌트 마운트/언마운트 시 인스턴스 관리
  useEffect(() => {
    selectInstances.add(closeThisSelect);

    return () => {
      selectInstances.delete(closeThisSelect);
    };
  }, []);

  /** 스크롤 가능한 부모 찾기 */
  const getScrollableParents = (element: HTMLElement | null): HTMLElement[] => {
    const parents: HTMLElement[] = [];
    let current = element?.parentElement;
    while (current) {
      const style = window.getComputedStyle(current);
      const isScrollable =
        style.overflowY === 'scroll' ||
        style.overflowY === 'auto' ||
        style.overflow === 'scroll' ||
        style.overflow === 'auto';
      if (isScrollable) parents.push(current);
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
        const optionsHeight = Math.min(options.length * optionHeight, 200);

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
  }, [isOpen, options.length]);

  const handleTriggerClick = () => {
    if (disabled) return;

    if (isOpen) {
      closeThisSelect();
    } else {
      closeOtherSelects();
      setSearch('');
      setIsOpen(true);
    }
  };

  const handleOptionClick = (
    value: string,
    onChange: (value: string) => void,
  ) => {
    onChange(value);
    closeThisSelect();
  };

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field }) => {
        const selectedLabel =
          options?.find((opt) => opt.value === field.value)?.label ||
          placeholder;

        return (
          <div
            ref={selectRef}
            className={`simple-select ${isOpen ? 'open' : ''} ${className} ${
              optionsPosition.direction === 'up'
                ? 'direction-up'
                : 'direction-down'
            } ${disabled ? 'disabled' : ''}`}
          >
            <div
              ref={triggerRef}
              className='simple-select__trigger'
              onClick={handleTriggerClick}
            >
              <div className='flex_row_center'>
                {selectLabel && (
                  <div className='select-label'>
                    <span>{selectLabel}</span>
                  </div>
                )}
                <span>{selectedLabel}</span>
              </div>
              <span className='simple-select__arrow' />
            </div>

            {isOpen &&
              ReactDOM.createPortal(
                <div
                  className='simple-select__options'
                  style={{
                    top: optionsPosition.top,
                    left: optionsPosition.left,
                    width: optionsPosition.width,
                    margin: '5px 0px',
                  }}
                >
                  {/* 🔍 검색 영역 */}
                  {searchAble && (
                    <div className='simple-select__search'>
                      <input
                        type='text'
                        value={search}
                        placeholder='검색'
                        onChange={(e) => setSearch(e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  )}

                  {filteredOptions.length === 0 && (
                    <div className='simple-select__empty'>
                      검색 결과가 없습니다.
                    </div>
                  )}

                  {filteredOptions.map((option) => (
                    <div
                      key={option.value}
                      className={`simple-select__option ${
                        option.value === field.value ? 'selected' : ''
                      } ${option.isCustomInput ? 'custom-input-option' : ''}`}
                      onClick={() =>
                        handleOptionClick(option.value, field.onChange)
                      }
                    >
                      {option.isCustomInput ? (
                        <>
                          <p className='lh-160'>{option.label}</p>
                          <span className='point f-14px lh-160'>
                            로켓검색에 없을 때만 사용하세요!
                          </span>
                        </>
                      ) : (
                        option.label
                      )}
                    </div>
                  ))}
                </div>,
                document.body,
              )}
          </div>
        );
      }}
    />
  );
};

export default CustomSelectUc;
