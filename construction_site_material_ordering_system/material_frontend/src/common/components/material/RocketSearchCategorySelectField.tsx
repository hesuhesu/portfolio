/**
 * @file 로켓검색 카테고리 select (원문 hint 없음 — 지급/구매요청용)
 */
import type { Control } from 'react-hook-form';
import CustomSelectUc from '../selectbox/CustomSelectUc';
import type { MaterialSearchCategoryItem } from '../../../interface/material';
import { resolveRocketSearchCategorySelectLabel } from '../../utils/rocketSearchCategoryOptions';

type Props = {
  control: Control<any>;
  name: 'category1' | 'category2' | 'category3';
  options: Array<{ value: string; label: string; isCustomInput?: boolean }>;
  categoryList?: MaterialSearchCategoryItem[];
  categoryValue?: string | null;
  onOptionSelect?: (
    value: string,
    previousValue: string | null | undefined,
  ) => void;
  /** @deprecated 원문 picker 제거 — 호환용 no-op */
  onOpenRawPicker?: (normKey: string) => void;
  className?: string;
  propOptionsHeight?: number;
  initialOpen?: boolean;
  disabled?: boolean;
};

/** CustomSelectUc만 노출 (원문 hint/모달 없음) */
const RocketSearchCategorySelectField = ({
  control,
  name,
  options,
  categoryList,
  onOptionSelect,
  className = '',
  propOptionsHeight,
  initialOpen,
  disabled,
}: Props) => {
  const resolveSelectedLabel = (
    value: string | null | undefined,
    opts: Array<{ value: string; label: string }>,
  ) =>
    resolveRocketSearchCategorySelectLabel(categoryList, value, opts) ||
    undefined;

  return (
    <CustomSelectUc
      control={control}
      name={name}
      options={options}
      className={className}
      propOptionsHeight={propOptionsHeight}
      initialOpen={initialOpen}
      disabled={disabled}
      onOptionSelect={onOptionSelect}
      resolveSelectedLabel={resolveSelectedLabel}
    />
  );
};

export default RocketSearchCategorySelectField;
