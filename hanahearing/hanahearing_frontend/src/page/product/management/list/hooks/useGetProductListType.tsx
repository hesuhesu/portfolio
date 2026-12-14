import { useQuery } from '@tanstack/react-query';
import { getProductListTypeApi } from '../../../../../api/product/management';
import { ProductManagementListFilterTypeListSchema } from '../../interface/list';
import React, { useMemo } from 'react';

export const useGetProductListType = (
  manufacturerId: string | null,
  categoryId: string | null,
  nullable: boolean = false,
  nullableText: string = '선택',
) => {
  const { data: typeList } = useQuery({
    queryKey: ['getProductListType', manufacturerId, categoryId],
    queryFn: () => getProductListTypeApi(manufacturerId, categoryId),
    select: (data) => data?.data?.result ?? [],
    enabled:
      manufacturerId !== null && manufacturerId !== '' && manufacturerId != '0',
  });

  const optionListInit = nullable
    ? [<option value={''}>{nullableText}</option>]
    : [];
  const typeOptionList = useMemo(() => {
    const parsed =
      ProductManagementListFilterTypeListSchema.safeParse(typeList);

    if (!parsed.success) {
      return optionListInit;
    }

    return [
      ...optionListInit,
      ...parsed.data
        .filter((el) => !el.deleteFlag)
        .map((el) => (
          <option value={el.hearingAidTypeId}>{el.hearingAidType}</option>
        )),
    ];
  }, [typeList]);

  return { typeList, typeOptionList };
};
