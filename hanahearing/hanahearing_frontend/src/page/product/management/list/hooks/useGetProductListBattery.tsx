import { useQuery } from '@tanstack/react-query';
import { getProductListBatteryApi } from '../../../../../api/product/management';
import React, { useMemo } from 'react';
import { ProductManagementListFilterBatteryListSchema } from '../../interface/list';

export const useGetProductListBattery = (
  manufacturerId: string | null,
  categoryId: string | null,
  nullable: boolean = false,
  nullableText: string = '선택',
) => {
  const { data: batteryList } = useQuery({
    queryKey: ['getProductListBattery', manufacturerId, categoryId],
    queryFn: () => getProductListBatteryApi(manufacturerId, categoryId),
    select: (data) => data?.data?.result ?? [],
    enabled:
      manufacturerId !== null && manufacturerId !== '' && manufacturerId != '0',
  });

  const optionListInit = nullable
    ? [<option value={''}>{nullableText}</option>]
    : [];
  const batteryOptionList = useMemo(() => {
    const parsed =
      ProductManagementListFilterBatteryListSchema.safeParse(batteryList);

    if (!parsed.success) {
      return optionListInit;
    }

    return [
      ...optionListInit,
      ...parsed.data
        .filter((el) => !el.deleteFlag)
        .map((el) => (
          <option value={el.hearingAidBatteryId}>{el.hearingAidBattery}</option>
        )),
    ];
  }, [batteryList]);

  return { batteryList, batteryOptionList };
};
