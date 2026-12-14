/**
 * @file 멀티 선택 셀렉트 (기본 — 내부 state)
 * @description defaultValue 로 초기화, onChange 로 선택값(string[]) 전달
 * @see CustomInputSelectBase.tsx
 */
import React, { useState } from 'react';
import {
  CustomInputSelectBase,
  CustomInputSelectBaseProps,
  MultiSelectOption,
} from './CustomInputSelectBase';

export type { MultiSelectOption };

export interface CustomInputSelectProps extends Omit<
  CustomInputSelectBaseProps,
  'value' | 'onChange'
> {
  defaultValue?: string[];
  onChange?: (values: string[]) => void;
}

/** 내부 state 로 관리하는 멀티 셀렉트 */
const CustomInputSelect: React.FC<CustomInputSelectProps> = ({
  defaultValue = [],
  onChange,
  ...rest
}) => {
  const [internalValues, setInternalValues] = useState<string[]>(defaultValue);

  const handleChange = (next: string[]) => {
    setInternalValues(next);
    onChange?.(next);
  };

  return (
    <CustomInputSelectBase
      {...rest}
      value={internalValues}
      onChange={handleChange}
    />
  );
};

export default CustomInputSelect;
