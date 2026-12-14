import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { Control, Controller } from 'react-hook-form';

interface Option {
  value: string;
  label: string;
  isCustomInput?: boolean;
}

interface SimpleSelectProps {
  control: Control<any>;
  name: string;
  options: Option[];
  placeholder?: string;
  className?: string;
  selectLabel?: string;
  disabled?: boolean;
}

const selectInstances = new Set<() => void>();

const CustomInputSelectUc: React.FC<SimpleSelectProps> = ({
  control,
  name,
  options,
  placeholder = '',
  className = '',
  selectLabel = '',
  disabled = false,
}) => {
  return (
    <Controller
      control={control}
      name={name}
      defaultValue=''
      render={({ field }) => (
        <SelectInner
          {...field}
          options={options}
          placeholder={placeholder}
          className={className}
          selectLabel={selectLabel}
          disabled={disabled}
        />
      )}
    />
  );
};

interface InnerProps {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  placeholder?: string;
  className?: string;
  selectLabel?: string;
  disabled?: boolean;
}

const SelectInner: React.FC<InnerProps> = ({
  value,
  onChange,
  options,
  placeholder,
  className,
  selectLabel,
  disabled,
}) => {
  const [isEditing, setIsEditing] = useState(false);

  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [filteredOptions, setFilteredOptions] = useState(options);

  const isSelectingRef = useRef(false);

  const [optionsPosition, setOptionsPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
    direction: 'down' as 'up' | 'down',
  });

  const triggerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const closeThisSelect = () => setIsOpen(false);

  useEffect(() => {
    selectInstances.add(closeThisSelect);
    return () => {
      selectInstances.delete(closeThisSelect);
    };
  }, []);

  useEffect(() => {
    if (isEditing) return; // 🔥 편집 중이면 덮어쓰기 금지

    const selected = options.find((opt) => opt.value === value);
    if (selected && selected.value !== '') {
      setInputValue(selected.label);
    } else {
      setInputValue('');
    }
  }, [value, options, isEditing]);

  // // form value → input 표시
  // useEffect(() => {
  //   const selected = options.find((opt) => opt.value === value);
  //   if (selected) {
  //     setInputValue(selected.label);
  //   }
  // }, [value, options]);

  // 필터링
  useEffect(() => {
    if (!inputValue.trim() || inputValue === '선택') {
      setFilteredOptions(options);
    } else {
      setFilteredOptions(
        options.filter((o) =>
          o.label.toLowerCase().includes(inputValue.toLowerCase()),
        ),
      );
    }
  }, [inputValue, options]);

  const calculateOptionsPosition = () => {
    if (!triggerRef.current) return;

    const rect = triggerRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    const optionHeight = 43;
    const optionsHeight = Math.min(filteredOptions.length * optionHeight, 200);

    const spaceBelow = viewportHeight - rect.bottom;
    const spaceAbove = rect.top;

    const direction =
      spaceBelow < optionsHeight && spaceAbove >= optionsHeight ? 'up' : 'down';

    const top = direction === 'down' ? rect.bottom : rect.top - optionsHeight;

    setOptionsPosition({
      top,
      left: rect.left,
      width: rect.width,
      direction,
    });
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;

      if (
        !target.closest('.simple-select__options') &&
        !target.closest('.simple-select__trigger')
      ) {
        selectInstances.forEach((fn) => fn());
      }
    };

    if (isOpen) {
      calculateOptionsPosition();
      window.addEventListener('resize', calculateOptionsPosition);
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', calculateOptionsPosition);
    };
  }, [isOpen, filteredOptions.length]);

  const handleSelect = (value: string, label: string) => {
    isSelectingRef.current = true;

    setInputValue(label);
    onChange(value);
    setIsOpen(false);
    setIsEditing(false); // 🔥 편집 종료

    // 🔥 핵심: input blur
    inputRef.current?.blur();

    setTimeout(() => {
      isSelectingRef.current = false;
    }, 0);
  };

  const handleBlur = () => {
    if (isSelectingRef.current) return; // 🔥 핵심

    setIsEditing(false);

    const selected = options.find((opt) => opt.value === value);
    if (selected && selected.value !== '') {
      setInputValue(selected.label);
    } else {
      setInputValue('');
    }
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
    e.stopPropagation();

    setIsEditing(true); // 🔥 편집 시작
    setInputValue(''); // 🔥 전체 지우기

    if (!isOpen) {
      setIsOpen(true);
    }
  };

  const handleInputClick = (e: React.MouseEvent<HTMLInputElement>) => {
    e.stopPropagation();

    // 🔥 전체 상태일 때 초기화
    if (!value) {
      setInputValue('');
      onChange(''); // 전체 상태로 변경
    }

    if (!isOpen) {
      setIsOpen(true);
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && filteredOptions.length > 0) {
      const target =
        filteredOptions.find((option) => option.value !== '') ??
        filteredOptions[0];
      handleSelect(target.value, target.label);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleTriggerClick = () => {
    if (isOpen) {
      setIsOpen(false);
      inputRef.current?.blur(); // 🔥 닫을 때 blur
      return;
    }

    setIsOpen(true);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  return (
    <div
      className={`simple-select ${isOpen ? 'open' : ''} ${className} ${
        disabled ? 'disabled' : ''
      }`}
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

          <input
            ref={inputRef}
            type='text'
            className='select-input'
            value={inputValue}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            onBlur={handleBlur} // 🔥 추가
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
              top: optionsPosition.top,
              left: optionsPosition.left,
              width: optionsPosition.width,
            }}
          >
            {filteredOptions.length ? (
              filteredOptions.map((option) => (
                <div
                  key={option.value}
                  className={`simple-select__option ${
                    option.value === value ? 'selected' : ''
                  }`}
                  // onClick={() => handleSelect(option.value, option.label)}
                  onMouseDown={(e) => {
                    e.preventDefault(); // 🔥 blur 방지 핵심

                    isSelectingRef.current = true;

                    handleSelect(option.value, option.label);
                  }}
                >
                  {option.label}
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

export default CustomInputSelectUc;
