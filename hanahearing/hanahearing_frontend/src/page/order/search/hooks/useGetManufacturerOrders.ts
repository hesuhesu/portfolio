import { useQuery } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { GetOrdersFranchiseIdListApiForm } from '../../interface/management';
import { getManufacturerOrders } from '../../../../api/order/manufacturer';
import { jwtInfo } from '../../../../common/state';

/**
 * 제조사 주문 목록 조회 훅
 * role=4 제조사 사용자가 자사 제품이 포함된 주문만 조회하기 위해 사용
 * @param data 검색 조건 (날짜, 키워드, 페이징 등)
 * @returns useQuery 결과
 */
export const useGetManufacturerOrders = (
  data: GetOrdersFranchiseIdListApiForm,
) => {
  const jwt = useAtomValue(jwtInfo);

  return useQuery({
    queryKey: ['getManufacturerOrders', data],
    queryFn: () =>
      getManufacturerOrders({
        franchiseId: data?.franchiseId,
        fromDate: data?.fromDate,
        toDate: data?.toDate,
        keyword: data?.keyword,
        orderCode: data?.orderCode,
        pageNo: data?.pageNo,
        limit: data?.limit,
      }),
    enabled: jwt?.role === '4',
    select: (data) => data?.data?.result ?? [],
  });
};
