import React, { useState, useRef, useEffect } from 'react';
import Select from 'react-select';

interface CustomTimePickerProps {
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  inputClass?: string;
}

const TimePicker: React.FC<CustomTimePickerProps> = ({
  value,
  onChange,
  className,
  inputClass,
}) => {
  const [open, setOpen] = useState(false);
  const [hour, setHour] = useState<number | null>(null);
  const [minute, setMinute] = useState<number | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!value) return;
    const [h, m] = value.split(':').map(Number);
    setHour(h);
    setMinute(m);
  }, [value]);

  // 외부 클릭 시 닫기
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputClick = () => setOpen((prev) => !prev);

  // 시, 분 선택 시 업데이트
  const handleSelect = (h: number | null, m: number | null) => {
    if (h !== null && m !== null) {
      const formatted = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
      onChange?.(formatted);
      setOpen(false);
    }
  };

  const hours = Array.from({ length: 24 }, (_, i) => ({
    value: i,
    label: String(i).padStart(2, '0'),
  }));

  const minutes = Array.from({ length: 60 }, (_, i) => ({
    value: i,
    label: String(i).padStart(2, '0'),
  }));

  // react-select 공통 스타일
  const selectStyles = {
    control: (base: any) => ({
      ...base,
      zIndex: 9999,
    }),
    menu: (base: any) => ({
      ...base,
      zIndex: 9999,
    }),
    menuPortal: (base: any) => ({
      ...base,
      zIndex: 9999, // 모달 위에서도 보이게
    }),
    valueContainer: (base: any) => ({
      ...base,
      // padding: '0 8px',
    }),
    indicatorsContainer: (base: any) => ({
      ...base,
      // paddingRight: '8px',
    }),
  };

  return (
    <div
      ref={wrapperRef}
      style={{ position: 'relative', display: 'inline-block' }}
      className={className}
    >
      <input
        type='text'
        readOnly
        value={value || ''}
        placeholder='시간 선택'
        onClick={handleInputClick}
        className={`my_input ${inputClass}`}
        style={{
          // width: '100%',
          padding: '9px 14px',
          cursor: 'pointer',
        }}
      />

      {open && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '8px',
            backgroundColor: '#fff',
            border: '1px solid #eee',
            borderRadius: '8px',
            padding: '10px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          }}
        >
          {/* 시 선택 */}
          <div style={{ width: '80px' }}>
            <Select
              classNamePrefix='my_custom_select'
              isSearchable={false}
              isClearable={false}
              placeholder='시'
              options={hours}
              value={hours.find((h) => h.value === hour) || null}
              onChange={(opt) => {
                const newHour = opt ? opt.value : null;
                setHour(newHour);
                handleSelect(newHour, minute);
              }}
              styles={selectStyles}
              menuPortalTarget={document.body}
              menuPosition='fixed'
              noOptionsMessage={() => ''}
              components={{
                DropdownIndicator: () => (
                  <svg
                    width='16'
                    height='16'
                    viewBox='0 0 18 18'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                    style={{ width: '16px', marginRight: '8px' }}
                  >
                    <path
                      d='M14.5 6.53711L9 12.0371L3.5 6.53711'
                      stroke='#666666'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                ),
                IndicatorSeparator: () => null,
              }}
            />
          </div>

          {/* 분 선택 */}
          <div style={{ width: '80px' }}>
            <Select
              classNamePrefix='my_custom_select'
              isSearchable={false}
              isClearable={false}
              placeholder='분'
              options={minutes}
              value={minutes.find((m) => m.value === minute) || null}
              onChange={(opt) => {
                const newMinute = opt ? opt.value : null;
                setMinute(newMinute);
                handleSelect(hour, newMinute);
              }}
              styles={selectStyles}
              menuPortalTarget={document.body}
              menuPosition='fixed'
              noOptionsMessage={() => ''}
              components={{
                DropdownIndicator: () => (
                  <svg
                    width='16'
                    height='16'
                    viewBox='0 0 18 18'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                    style={{ width: '16px', marginRight: '8px' }}
                  >
                    <path
                      d='M14.5 6.53711L9 12.0371L3.5 6.53711'
                      stroke='#666666'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                ),
                IndicatorSeparator: () => null,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default TimePicker;
