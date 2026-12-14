/**
 * @file 로켓검색 — 원문 variant 2차 select 행
 */
import type { Control } from 'react-hook-form';
import CustomSelectUc from '../selectbox/CustomSelectUc';
import type { RocketSearchCategoryOption } from '../../utils/rocketSearchCategoryOptions';

type Props = {
  control: Control<any>;
  name: 'category1' | 'category2' | 'category3';
  label: string;
  options: RocketSearchCategoryOption[];
  visible: boolean;
};

const RocketSearchRawVariantRow = ({
  control,
  name,
  label,
  options,
  visible,
}: Props) => {
  if (!visible || options.length === 0) return null;
  return (
    <tr>
      <th>{label}</th>
      <td colSpan={3}>
        <CustomSelectUc
          options={options}
          control={control}
          name={name}
          className=''
          propOptionsHeight={280}
        />
      </td>
    </tr>
  );
};

export default RocketSearchRawVariantRow;
