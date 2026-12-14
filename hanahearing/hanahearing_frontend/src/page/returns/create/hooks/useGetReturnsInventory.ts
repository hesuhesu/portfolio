import { useQuery } from '@tanstack/react-query';
import { getReturnsInventoryApi } from '../../../../api/returns';
import { ReturnsDetailItemType } from '../../interface';
import { DefaultResType } from '../../../../common/types/response';

export default function useGetReturnsInventory(param: number) {
  const { data } = useQuery<
    DefaultResType<ReturnsDetailItemType>,
    Error,
    ReturnsDetailItemType
  >({
    queryFn: () => getReturnsInventoryApi(param),
    queryKey: ['getReturnsInventory', param],
    select: (res) => res.data.result,
    enabled: param !== 0,
  });

  return { data };
}
