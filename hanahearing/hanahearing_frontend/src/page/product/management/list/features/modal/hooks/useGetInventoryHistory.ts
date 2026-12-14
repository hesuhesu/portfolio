import { useQuery } from '@tanstack/react-query';
import { DefaultResType } from '../../../../../../../common/types/response';
import { getInventoryHistoryApi } from '../../../../../../../api/inventory/inventory';
import {
  defaultInventoryHistoryMap,
  InventoryHistoryMapType,
  InventoryStatusParamType,
} from '../../../../interface/inventory';

export default function useGetInventoryHistory(
  param: InventoryStatusParamType,
) {
  const { data } = useQuery<
    DefaultResType<InventoryHistoryMapType>,
    Error,
    InventoryHistoryMapType
  >({
    queryFn: () => getInventoryHistoryApi(param),
    queryKey: ['getInventoryHistory', param],
    select: (res) => res.data.result ?? defaultInventoryHistoryMap,
    enabled: param.inventoryId !== 0,
  });

  return { data };
}
