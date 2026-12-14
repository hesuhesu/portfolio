import { useQuery } from '@tanstack/react-query';
import { DefaultResType } from '../../../../../../../common/types/response';
import { getInventoryApi } from '../../../../../../../api/inventory/inventory';
import {
  defaultInventoryMap,
  InventoryMapType,
  InventorySearchParamType,
} from '../../../../interface/inventory';
import { SaleInventorySearchParamType } from '../../../../../../sales/interface';

export default function useGetInventory(
  param: InventorySearchParamType | SaleInventorySearchParamType,
) {
  const { data } = useQuery<
    DefaultResType<InventoryMapType>,
    Error,
    InventoryMapType
  >({
    queryFn: () => getInventoryApi(param),
    queryKey: ['getInventory', param],
    select: (res) => res.data.result ?? defaultInventoryMap,
    enabled: param.franchiseId !== 0,
  });

  return { data };
}
