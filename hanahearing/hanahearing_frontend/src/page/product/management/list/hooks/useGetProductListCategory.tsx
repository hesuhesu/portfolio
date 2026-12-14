import { useQuery } from '@tanstack/react-query';
import { getProductListCategoryApi } from '../../../../../api/product/management';
import { ProductManagementListFilterCategoryListSchema } from '../../interface/list';
import React, { useMemo } from 'react';

export const useGetProductListCategory = (
  manufacturerId: string | null,
  nullable: boolean = false,
  nullableText: string = '선택',
) => {
  const { data: categoryList } = useQuery({
    queryKey: ['getProductListCategory', manufacturerId],
    queryFn: () => getProductListCategoryApi(manufacturerId),
    select: (data) => data?.data?.result ?? [],
  });

  const optionListInit = nullable
    ? [<option value={''}>{nullableText}</option>]
    : [];
  const categoryOptionList = useMemo(() => {
    const parsed =
      ProductManagementListFilterCategoryListSchema.safeParse(categoryList);

    if (!parsed.success) {
      return optionListInit;
    }

    return [
      ...optionListInit,
      ...parsed.data
        .filter((el) => !el.deleteFlag)
        .map((el) => (
          <option value={el.productCategoryId}>{el.productCategoryName}</option>
        )),
    ];
  }, [categoryList]);

  return { categoryList, categoryOptionList };
};
