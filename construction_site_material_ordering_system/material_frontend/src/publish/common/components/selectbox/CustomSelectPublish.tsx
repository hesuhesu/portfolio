import React, { useEffect, useRef, useState } from 'react';

interface SimpleSelectProps {
  options: Array<{ value: string; label: string; isCustomInput?: boolean }>;
  defaultValue?: string;
  onSelect?: (value: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

const CustomSelectPublish: React.FC<SimpleSelectProps> = ({
  options,
  defaultValue = '',
  onSelect,
  placeholder = '',
  className = '',
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(defaultValue);
  const [optionsPosition, setOptionsPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
    direction: 'down' as 'up' | 'down',
  });
  const selectRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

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

  // 옵션 위치 계산 및 외부 클릭 감지
  useEffect(() => {
    const calculateOptionsPosition = () => {
      if (triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        // 옵션 목록의 예상 높이 (평균 옵션 높이 * 옵션 개수)
        const optionHeight = 43; // 각 옵션의 예상 높이
        const optionsHeight = Math.min(options.length * optionHeight, 200); // 최대 200px

        // 아래쪽 공간이 충분한지 확인
        const spaceBelow = viewportHeight - rect.bottom;
        const spaceAbove = rect.top;

        const direction =
          spaceBelow < optionsHeight && spaceAbove >= optionsHeight
            ? 'up'
            : 'down';

        let top;
        if (direction === 'down') {
          top = rect.bottom + window.scrollY;
        } else {
          top = rect.top + window.scrollY - optionsHeight;
        }

        setOptionsPosition({
          top,
          left: rect.left + window.scrollX,
          width: rect.width,
          direction,
        });
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    // 스크롤 시 옵션 닫기
    const handleScroll = () => {
      setIsOpen(false);
    };

    if (isOpen) {
      calculateOptionsPosition();
      // 창 크기 변경 시 위치 재계산
      window.addEventListener('resize', calculateOptionsPosition);
      // 스크롤 시 옵션 닫기
      window.addEventListener('scroll', handleScroll, { passive: true });

      // 스크롤 가능한 부모 요소들에도 이벤트 리스너 추가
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

      // 부모 요소들의 이벤트 리스너도 정리
      if (isOpen && triggerRef.current) {
        const scrollableParents = getScrollableParents(triggerRef.current);
        scrollableParents.forEach((parent) => {
          parent.removeEventListener('scroll', handleScroll);
        });
      }
    };
  }, [isOpen, options.length]);

  const handleSelect = (value: string) => {
    setSelectedValue(value);
    onSelect?.(value);
    setIsOpen(false);
  };

  const selectedLabel =
    options.find((opt) => opt.value === selectedValue)?.label || placeholder;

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
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{selectedLabel}</span>
        <span className='simple-select__arrow' />
      </div>

      {isOpen && (
        <div
          className='simple-select__options'
          style={{
            top: `${optionsPosition.top}px`,
            left: `${optionsPosition.left}px`,
            width: `${optionsPosition.width}px`,
          }}
        >
          {options.map((option) => (
            <div
              key={option.value}
              className={`simple-select__option ${
                option.value === selectedValue ? 'selected' : ''
              } ${option.isCustomInput ? 'custom-input-option' : ''}`}
              onClick={() => handleSelect(option.value)}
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
        </div>
      )}
    </div>
  );
};

export default CustomSelectPublish;
