/**
 * @file 멀티 선택 셀렉트 (react-hook-form)
 * @description Controller 로 name / control 에 string[] 바인딩
 * @see CustomInputSelectBase.tsx, CustomSelectUc.tsx
 */
import React from 'react';
import {
  Control,
  Controller,
  FieldPath,
  FieldValues,
  RegisterOptions,
} from 'react-hook-form';
import {
  CustomInputSelectBase,
  MultiSelectOption,
} from './CustomInputSelectBase';

export type { MultiSelectOption };

export interface CustomInputSelectUcProps<T extends FieldValues> {
  name: FieldPath<T>;
  control: Control<T>;
  options: MultiSelectOption[];
  rules?: RegisterOptions<T>;
  onSearch?: (query: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  className?: string;
  /** `.multi-select` 루트 전용 추가 클래스 */
  multiClassName?: string;
  selectLabel?: string;
  disabled?: boolean;
  /** true: 단일 선택 — chip 미표시 */
  single?: boolean;
  /** true: 검색 버튼 클릭 시에만 옵션 필터 */
  searchOnSubmit?: boolean;
  /** field.onChange 이후 호출 */
  onValueChange?: (values: string[]) => void;
  renderOption?: (
    option: MultiSelectOption,
    state: { selected: boolean; active: boolean },
  ) => React.ReactNode;
  renderChip?: (
    option: MultiSelectOption,
    remove: () => void,
  ) => React.ReactNode;
  /** portal 팝업 z-index — 모달 내부 사용 시 getModalZIndex(depth)+α 권장 */
  popupZIndex?: number;
}

/** react-hook-form Controller 기반 멀티 셀렉트 */
const CustomInputSelectUc = <T extends FieldValues>({
  name,
  control,
  rules,
  options,
  onSearch,
  placeholder,
  searchPlaceholder,
  className,
  multiClassName,
  selectLabel,
  disabled,
  single,
  searchOnSubmit,
  onValueChange,
  renderOption,
  renderChip,
  popupZIndex,
}: CustomInputSelectUcProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      defaultValue={[] as never}
      render={({ field }) => {
        const currentValue = Array.isArray(field.value) ? field.value : [];

        const handleChange = (next: string[]) => {
          field.onChange(next);
          onValueChange?.(next);
        };

        return (
          <CustomInputSelectBase
            options={options}
            value={currentValue}
            onChange={handleChange}
            onSearch={onSearch}
            placeholder={placeholder}
            searchPlaceholder={searchPlaceholder}
            className={className}
            multiClassName={multiClassName}
            selectLabel={selectLabel}
            disabled={disabled}
            single={single}
            searchOnSubmit={searchOnSubmit}
            renderOption={renderOption}
            renderChip={renderChip}
            popupZIndex={popupZIndex}
          />
        );
      }}
    />
  );
};

export default CustomInputSelectUc;
