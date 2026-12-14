import { Control, Controller } from 'react-hook-form';
import Select from 'react-select';

interface Option {
  value: string;
  label: string;
}

interface SelectBoxProps {
  control?: Control<any>;
  name?: string;
  className?: string;
  list?: Option[];
  placeholder?: string;
  disabled?: boolean;
}

const SelectBox: React.FC<SelectBoxProps> = ({
  control,
  name,
  className,
  list,
  placeholder = '선택',
  disabled = false,
}) => {
  // 옵션 하나 높이 예시: 38px
  const optionHeight = 38;
  const maxVisibleOptions = 5;
  const maxHeight = optionHeight * maxVisibleOptions;

  return (
    <>
      {control ? (
        <Controller
          control={control}
          name={name ? name : ''}
          render={({ field }) => (
            <Select
              {...field}
              classNamePrefix='my_custom_select'
              className={` ${className}`}
              isClearable={false}
              isSearchable={false}
              options={list}
              isDisabled={disabled}
              placeholder={placeholder}
              value={
                list ? list.find((opt) => opt.value === field.value) : null
              }
              onChange={(option) =>
                field.onChange((option as Option)?.value ?? '')
              }
              components={{
                DropdownIndicator: () => (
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
              styles={{
                menuPortal: (provided) => ({
                  ...provided,
                  zIndex: 99999,
                }),
                menuList: (provided) => ({
                  ...provided,
                  maxHeight: `${maxHeight}px`,
                  overflowY: 'auto',
                }),
              }}
              noOptionsMessage={() => ''}
              menuPortalTarget={document.body}
              menuPlacement='auto' // 화면 공간에 따라 위/아래 자동 선택
              menuPosition='fixed' // 스크롤 영역에 영향을 받지 않도록 고정
            />
          )}
        />
      ) : (
        <Select
          classNamePrefix='my_custom_select'
          className={` ${className}`}
          isClearable={false}
          isSearchable={false}
          options={list}
          isDisabled={disabled}
          placeholder={placeholder}
          components={{
            DropdownIndicator: () => (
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
          styles={{
            menuPortal: (provided) => ({
              ...provided,
              zIndex: 99999,
            }),
            menuList: (provided) => ({
              ...provided,
              maxHeight: `${maxHeight}px`,
              overflowY: 'auto',
            }),
          }}
          noOptionsMessage={() => ''}
          menuPortalTarget={document.body}
          menuPlacement='auto' // 화면 공간에 따라 위/아래 자동 선택
          menuPosition='fixed' // 스크롤 영역에 영향을 받지 않도록 고정
        />
      )}
    </>
  );
};

export default SelectBox;
