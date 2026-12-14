import React from 'react';
import Select from 'react-select';

const SelectBoxPublish = ({ className }: { className?: string }) => {
  return (
    <Select
      classNamePrefix='my_custom_select'
      // className='h-38px mb-17px'
      className={className}
      isClearable={false}
      isSearchable={false}
      components={{
        DropdownIndicator: ({ selectProps }) => (
          <svg
            width='18'
            height='18'
            viewBox='0 0 18 18'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            style={{ width: '18px', marginRight: '13px' }}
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
      options={[
        { value: '전체', label: '전체' },
        { value: '선택1', label: '선택1' },
        { value: '선택2', label: '선택2' },
      ]}
      placeholder='선택'
    />
  );
};

export default SelectBoxPublish;
