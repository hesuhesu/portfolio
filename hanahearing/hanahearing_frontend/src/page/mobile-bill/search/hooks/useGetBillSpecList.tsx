import { useQuery, UseQueryResult } from '@tanstack/react-query';
import {
  BillListSearchParamType,
  BillSpecListMapType,
  defaultBillSpecListMap,
} from '../../interface/search';
import { getBillSpecListApi } from '../../../../api/bill/search';
import dayjs from 'dayjs';

export const useGetBillSpecList = (
  param: BillListSearchParamType,
): UseQueryResult<BillSpecListMapType> => {
  return useQuery({
    queryFn: () =>
      getBillSpecListApi({
        ...param,
        startAt: dayjs(param.startAt).startOf('month').format('YYYY-MM-DD'),
        endAt: dayjs(param.endAt).startOf('month').format('YYYY-MM-DD'),
      }),
    queryKey: ['getBillSpecList', param],
    select: (data) => data?.data.result ?? defaultBillSpecListMap,
    enabled: param.franchiseId !== 0,
  });
};
