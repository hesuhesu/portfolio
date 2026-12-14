import { useQuery } from '@tanstack/react-query';
import { getProductListOutputApi } from '../../../../../api/product/management';
import { ProductManagementListFilterOutputListSchema } from '../../interface/list';
import React, { useMemo } from 'react';

export const useGetProductListOutput = (
  manufacturerId: string | null,
  categoryId: string | null,
  nullable: boolean = false,
  nullableText: string = '선택',
) => {
  const { data: outputList } = useQuery({
    queryKey: ['getProductListOutput', manufacturerId, categoryId],
    queryFn: () => getProductListOutputApi(manufacturerId, categoryId),
    select: (data) => data?.data?.result ?? [],
    enabled:
      manufacturerId !== null && manufacturerId !== '' && manufacturerId != '0',
  });

  const optionListInit = nullable
    ? [<option value={''}>{nullableText}</option>]
    : [];
  const outputOptionList = useMemo(() => {
    const parsed =
      ProductManagementListFilterOutputListSchema.safeParse(outputList);

    if (!parsed.success) {
      return optionListInit;
    }

    return [
      ...optionListInit,
      ...parsed.data
        .filter((el) => !el.deleteFlag)
        .map((el) => (
          <option value={el.hearingAidOutputId}>{el.hearingAidOutput}</option>
        )),
    ];
  }, [outputList]);

  return { outputList, outputOptionList };
};
