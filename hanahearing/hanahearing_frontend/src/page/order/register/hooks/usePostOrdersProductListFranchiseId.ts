import { useQuery } from '@tanstack/react-query';
import {
  getOrdersProductAidTypeProductCategoryIdManufacturerIdApi,
  postOrdersProductListFranchiseIdApi,
} from '../../../../api/order/orderManagementController';
import { PostOrdersProductListFranchiseIdApiForm } from '../../interface/register';

export const usePostOrdersProductListFranchiseId = (
  franchiseId: number,
  data: PostOrdersProductListFranchiseIdApiForm,
) => {
  return useQuery({
    queryKey: ['postOrdersProductListFranchiseId', franchiseId, data],
    queryFn: () => postOrdersProductListFranchiseIdApi(franchiseId, data),
    enabled:
      data?.hearingAidOutput !== null &&
      data?.hearingAidType !== null &&
      data?.platformName !== null,
    select: (data) => data?.data?.result ?? [],
  });
};
