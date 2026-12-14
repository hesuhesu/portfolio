import React, { useCallback, useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { Control, Controller } from 'react-hook-form';

interface SimpleSelectProps {
  name: string;
  control: Control<any>;
  options: Array<{ value: string; label: string; isCustomInput?: boolean }>;
  propOptionsHeight?: number;
  rules?: any;
  placeholder?: string;
  className?: string;
  searchAble?: boolean;
  disabled?: boolean;
  initialOpen?: boolean;
  /** norm 선택 직후 콜백 (원문 모달 등) */
  onOptionSelect?: (
    value: string,
    previousValue: string | null | undefined,
  ) => void;
  /** norm label 우선 표시 (form value가 원문이어도 정규화 라벨) */
  resolveSelectedLabel?: (
    value: string | null | undefined,
    options: Array<{ value: string; label: string }>,
  ) => string | undefined;
}

// 전역으로 모든 셀렉트박스 인스턴스를 관리
const selectInstances = new Set<() => void>();

const CustomSelectUc: React.FC<SimpleSelectProps> = ({
  name,
  control,
  rules,
  options,
  propOptionsHeight = 200,
  placeholder = '',
  className = '',
  searchAble = false,
  disabled = false,
  initialOpen = false,
  onOptionSelect,
  resolveSelectedLabel,
}) => {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [optionsPosition, setOptionsPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
    direction: 'down' as 'up' | 'down',
  });
  const [dynamicMaxHeight, setDynamicMaxHeight] = useState(propOptionsHeight);

  const selectRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  // 자동 포커싱
  const searchInputRef = useRef<HTMLInputElement>(null);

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

  const calculateOptionsPosition = useCallback(() => {
    if (!triggerRef.current) return;

    const rect = triggerRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    const optionHeight = 43;
    const optionsHeight = Math.min(
      options.length * optionHeight,
      propOptionsHeight,
    );

    const spaceBelow = viewportHeight - rect.bottom;
    const spaceAbove = rect.top;

    const direction =
      spaceBelow < optionsHeight && spaceAbove >= optionsHeight ? 'up' : 'down';

    const VIEWPORT_MARGIN = 16;
    const availableHeight =
      direction === 'down'
        ? Math.max(43, spaceBelow - VIEWPORT_MARGIN)
        : Math.max(43, spaceAbove - VIEWPORT_MARGIN);

    const calculatedMaxHeight = Math.min(propOptionsHeight, availableHeight);
    setDynamicMaxHeight(calculatedMaxHeight);

    const top =
      direction === 'down' ? rect.bottom : rect.top - calculatedMaxHeight;

    setOptionsPosition({
      top,
      left: rect.left,
      width: rect.width,
      direction,
    });
  }, [options.length, propOptionsHeight]);

  /** 레이아웃·스크롤 반영 후 위치 재계산 (카테고리 행 추가 등) */
  const positionUpdateTimersRef = useRef<number[]>([]);

  const scheduleOptionsPositionUpdate = useCallback(() => {
    calculateOptionsPosition();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        calculateOptionsPosition();
      });
    });
    positionUpdateTimersRef.current.forEach((id) => window.clearTimeout(id));
    positionUpdateTimersRef.current = [0, 50, 150].map((delay) =>
      window.setTimeout(calculateOptionsPosition, delay),
    );
  }, [calculateOptionsPosition]);

  useEffect(() => {
    if (initialOpen !== true) return;
    closeOtherSelects();
    setIsOpen(true);
    scheduleOptionsPositionUpdate();
  }, [initialOpen, scheduleOptionsPositionUpdate]);

  /** 포지션 계산 및 외부 클릭 감지 */
  useEffect(() => {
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
      if (isOpen) calculateOptionsPosition();
    };

    let layoutObserver: ResizeObserver | undefined;
    let parentResizeObserver: ResizeObserver | undefined;
    const scrollableParents: HTMLElement[] = [];

    if (isOpen) {
      scheduleOptionsPositionUpdate();

      window.addEventListener('resize', calculateOptionsPosition);
      window.addEventListener('scroll', handleScroll, { passive: true });

      scrollableParents.push(...getScrollableParents(triggerRef.current));
      scrollableParents.forEach((parent) => {
        parent.addEventListener('scroll', handleScroll, { passive: true });
      });

      layoutObserver = new ResizeObserver(() => {
        calculateOptionsPosition();
      });
      if (triggerRef.current) {
        layoutObserver.observe(triggerRef.current);
      }

      parentResizeObserver = new ResizeObserver(() => {
        scheduleOptionsPositionUpdate();
      });
      scrollableParents.forEach((parent) => {
        parentResizeObserver?.observe(parent);
      });
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', calculateOptionsPosition);
      window.removeEventListener('scroll', handleScroll);
      positionUpdateTimersRef.current.forEach((id) => window.clearTimeout(id));
      positionUpdateTimersRef.current = [];
      layoutObserver?.disconnect();
      parentResizeObserver?.disconnect();
      scrollableParents.forEach((parent) => {
        parent.removeEventListener('scroll', handleScroll);
      });
    };
  }, [
    isOpen,
    options.length,
    calculateOptionsPosition,
    scheduleOptionsPositionUpdate,
  ]);

  useEffect(() => {
    if (!isOpen) return;
    scheduleOptionsPositionUpdate();
  }, [filteredOptions.length, isOpen, scheduleOptionsPositionUpdate]);

  const handleTriggerClick = () => {
    if (disabled) return;

    if (isOpen) {
      closeThisSelect();
    } else {
      closeOtherSelects();
      setSearch('');
      setIsOpen(true);
      scheduleOptionsPositionUpdate();
    }
  };

  const handleOptionClick = (
    value: string,
    onChange: (value: string) => void,
    previousValue: string | null | undefined,
  ) => {
    onOptionSelect?.(value, previousValue);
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
          resolveSelectedLabel?.(field.value, options ?? []) ??
          (options?.find((opt) => opt.value === field.value)?.label ||
            placeholder);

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
              <span>{selectedLabel}</span>
              <span className='simple-select__arrow' />
            </div>

            {isOpen &&
              ReactDOM.createPortal(
                <div
                  className={`simple-select__options simple-select__options--${optionsPosition.direction}`}
                  style={{
                    top: optionsPosition.top,
                    left: optionsPosition.left,
                    width: optionsPosition.width,
                    maxHeight: dynamicMaxHeight,
                    margin: '5px 0px',
                    overflowY: 'auto',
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
                        handleOptionClick(
                          option.value,
                          field.onChange,
                          field.value,
                        )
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
