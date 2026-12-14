import { useQuery } from '@tanstack/react-query';
import { getPostpaidFranchiseIdApi } from '../../../api/deposit/post_deposit_management';
import { GetPostpaidFranchiseIdApiForm } from '../interface/post_deposit';

export const useGetPostpaidFranchiseId = (
  data: GetPostpaidFranchiseIdApiForm,
) => {
  return useQuery({
    queryKey: ['getPostpaidFranchiseId', data],
    queryFn: () => getPostpaidFranchiseIdApi(data),
    select: (data) => data?.data?.result ?? [],
    // 페이지 진입 직후 useFranchiseIdForFilter가 atom/localStorage로 franchiseId를 채우기 전에 null로 호출되는 것 방지
    enabled: data.franchiseId !== null && data.franchiseId !== undefined,
  });
};
