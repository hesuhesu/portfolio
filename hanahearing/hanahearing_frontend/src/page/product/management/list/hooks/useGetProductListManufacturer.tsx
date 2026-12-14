import { useQuery } from '@tanstack/react-query';
import { getProductListManufacturerApi } from '../../../../../api/product/management';
import { ProductManagementListFilterManufacturerListSchema } from '../../interface/list';
import { useMemo } from 'react';

export const useGetProductListManufacturer = (
  nullable: boolean = false,
  nullableText: string = '선택',
  includeNames: string[] = [],
) => {
  const { data: manufacturerList } = useQuery({
    queryKey: ['getProductListManufacturer'],
    queryFn: () => getProductListManufacturerApi(),
    select: (data) => data?.data?.result ?? [],
  });

  const optionListInit = nullable
    ? [<option value={''}>{nullableText}</option>]
    : [];
  const manufacturerOptionList = useMemo(() => {
    const parsed =
      ProductManagementListFilterManufacturerListSchema.safeParse(
        manufacturerList,
      );

    if (!parsed.success) {
      return optionListInit;
    }

    const returnList =
      includeNames.length !== 0
        ? [
            ...parsed.data
              .filter((el) => !el.deleteFlag)
              .filter((el) =>
                includeNames
                  .map((el) => el.toLowerCase())
                  .includes(el.manufacturerName.toLowerCase()),
              )
              .map((el) => (
                <option value={el.manufacturerId}>{el.manufacturerName}</option>
              )),
          ]
        : [
            ...parsed.data
              .filter((el) => !el.deleteFlag)
              .map((el) => (
                <option value={el.manufacturerId}>{el.manufacturerName}</option>
              )),
          ];

    return [...optionListInit, ...returnList];
  }, [manufacturerList]);

  return { manufacturerList, manufacturerOptionList };
};
