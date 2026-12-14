/**
 * @file 멀티 선택 셀렉트 (Controlled)
 * @description value / onChange 를 부모가 직접 관리
 * @see CustomInputSelectBase.tsx
 */
import React from 'react';
import {
  CustomInputSelectBase,
  CustomInputSelectBaseProps,
  MultiSelectOption,
} from './CustomInputSelectBase';

export type { MultiSelectOption };

export interface CustomInputSelectCProps extends Omit<
  CustomInputSelectBaseProps,
  'value'
> {
  value: string[];
}

/** Controlled 멀티 셀렉트 — value 는 필수 */
const CustomInputSelectC: React.FC<CustomInputSelectCProps> = ({
  value,
  onChange,
  ...rest
}) => {
  return <CustomInputSelectBase {...rest} value={value} onChange={onChange} />;
};

export default CustomInputSelectC;
