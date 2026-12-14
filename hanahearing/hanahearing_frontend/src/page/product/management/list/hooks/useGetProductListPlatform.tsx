import { useQuery } from '@tanstack/react-query';
import { getProductListPlatformApi } from '../../../../../api/product/management';
import React, { useMemo } from 'react';
import { ProductManagementListFilterPlatformListSchema } from '../../interface/list';

export const useGetProductListPlatform = (
  manufacturerId: string | null,
  categoryId: string | null,
  nullable: boolean = false,
  nullableText: string = '선택',
) => {
  const { data: platformList } = useQuery({
    queryKey: ['getProductListPlatform', manufacturerId, categoryId],
    queryFn: () => getProductListPlatformApi(manufacturerId, categoryId),
    select: (data) => data?.data?.result ?? [],
    enabled:
      manufacturerId !== null && manufacturerId !== '' && manufacturerId != '0',
  });

  const optionListInit = nullable
    ? [<option value={''}>{nullableText}</option>]
    : [];
  const platformOptionList = useMemo(() => {
    const parsed =
      ProductManagementListFilterPlatformListSchema.safeParse(platformList);

    if (!parsed.success) {
      return optionListInit;
    }

    return [
      ...optionListInit,
      ...parsed.data
        .filter((el) => !el.deleteFlag)
        .map((el) => <option value={el.platformId}>{el.platformName}</option>),
    ];
  }, [platformList]);

  return { platformList, platformOptionList };
};
