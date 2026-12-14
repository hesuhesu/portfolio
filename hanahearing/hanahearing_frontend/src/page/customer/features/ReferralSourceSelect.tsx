import { useState } from 'react';
import CreatableSelect from 'react-select/creatable';
import { StylesConfig } from 'react-select';
import {
  Control,
  Controller,
  FieldValues,
  Path,
  UseFormSetValue,
} from 'react-hook-form';

export interface SelectOption {
  value: string;
  label: string;
}

const iconSelect = `${process.env.PUBLIC_URL}/assets/icons/icon_select.svg`;

// width를 인자로 받아 스타일을 생성하는 함수로 변경
const getCustomStyles = (width: number): StylesConfig<SelectOption, false> => ({
  container: (base) => ({
    ...base,
    width: '100%',
    minWidth: `${width}px`,
    maxWidth: `${width}px`,
  }),
  control: (base) => ({
    ...base,
    minHeight: '34px',
    height: '34px',
    borderColor: '#e9e9e9',
    borderRadius: '5px',
    boxShadow: 'none',
    backgroundColor: '#fff',
    backgroundImage: `url(${iconSelect})`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'calc(100% - 10px) center',
    paddingLeft: '10px',
    paddingRight: '18px',
    cursor: 'pointer',
    '&:hover': {
      borderColor: '#e9e9e9',
    },
  }),
  indicatorsContainer: () => ({
    display: 'none',
  }),
  valueContainer: (base) => ({
    ...base,
    padding: 0,
    height: '32px',
  }),
  input: (base) => ({
    ...base,
    margin: 0,
    padding: 0,
    fontFamily: 'Pretendard-Regular',
    fontSize: '15px',
    lineHeight: '18px',
    color: '#222',
  }),
  singleValue: (base) => ({
    ...base,
    fontFamily: 'Pretendard-Regular',
    fontSize: '15px',
    lineHeight: '18px',
    color: '#222',
    margin: 0,
  }),
  placeholder: (base) => ({
    ...base,
    fontFamily: 'Pretendard-Regular',
    fontSize: '15px',
    lineHeight: '18px',
    color: '#222',
    margin: 0,
  }),
  menu: (base) => ({
    ...base,
    zIndex: 20,
    fontFamily: 'Pretendard-Regular',
    fontSize: '15px',
    borderRadius: '5px',
    width: 'max-content',
    minWidth: '100%',
  }),
  option: (base, state) => ({
    ...base,
    fontFamily: 'Pretendard-Regular',
    fontSize: '15px',
    lineHeight: '18px',
    color: '#222',
    backgroundColor: state.isSelected
      ? '#f1f3f5'
      : state.isFocused
        ? '#f8f9fa'
        : '#fff',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  }),
  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
});

interface FormSelectProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  setValue: UseFormSetValue<TFieldValues>;
  watchValue?: string;
  name: Path<TFieldValues>;
  detailName?: Path<TFieldValues>;
  options: SelectOption[];
  placeholder?: string;
  isSearchable?: boolean;
  formatCreateLabel?: (inputValue: string) => string;
  onValueChange?: (value: string, selected: SelectOption | null) => void;
  /** 셀렉트 컨테이너 너비 (px 단위 숫자, 기본값 90) */
  width?: number;
}

function ReferralSourceSelect<TFieldValues extends FieldValues>({
  control,
  setValue,
  watchValue,
  name,
  detailName,
  options,
  placeholder = '선택',
  isSearchable = true,
  formatCreateLabel,
  onValueChange,
  width = 90,
}: FormSelectProps<TFieldValues>) {
  const [inputValue, setInputValue] = useState('');

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <CreatableSelect<SelectOption, false>
          inputId={name}
          name={field.name}
          classNamePrefix="form-select"
          options={options}
          styles={getCustomStyles(width)}
          menuPortalTarget={document.body}
          menuPosition="fixed"
          placeholder={placeholder}
          isSearchable={isSearchable}
          inputValue={inputValue}
          formatCreateLabel={formatCreateLabel ?? ((inputValue) => inputValue)}
          value={
            options.find((opt) => opt.value === watchValue) ??
            (watchValue ? { value: watchValue, label: watchValue } : null)
          }
          onMenuOpen={() => {
            // 기존 선택값을 입력 필드에 미리 채워 이어서 타이핑 가능하게 함
            if (watchValue) {
              setInputValue(watchValue);
            }
          }}
          onChange={(selected) => {
            const value = selected?.value ?? '';
            field.onChange(value);
            setInputValue('');
            if (detailName) {
              setValue(detailName, value as any);
            }
            onValueChange?.(value, selected);
          }}
          onInputChange={(newVal, actionMeta) => {
            // menu-close / set-value 액션은 inputValue 유지
            if (
              actionMeta?.action !== 'menu-close' &&
              actionMeta?.action !== 'set-value'
            ) {
              setInputValue(newVal ?? '');
            }
          }}
          onBlur={() => {
            field.onBlur();
            const typed = inputValue.trim();
            if (typed && !options.some((opt) => opt.value === typed)) {
              field.onChange(typed);
              if (detailName) {
                setValue(detailName, typed as any);
              }
              onValueChange?.(typed, { value: typed, label: typed });
            }
          }}
        />
      )}
    />
  );
}

export default ReferralSourceSelect;
