import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getProductDetailIncomingListApi } from '../../../../../api/product/management';
import {
  defaultProductManagementDetailIncomingListMap,
  ProductManagementDetailIncomingListMapType,
  ProductManagementDetailSubInfoSearchParamType,
} from '../../interface/detail';
import { useEffect } from 'react';
import { useModal } from '../../../../../common/hooks/useModal';

export const useGetProductDetailIncomingList = (
  param: ProductManagementDetailSubInfoSearchParamType,
  errorCallback = () => {},
): UseQueryResult<ProductManagementDetailIncomingListMapType> => {
  const { handleModal } = useModal();

  const result = useQuery({
    queryKey: ['getProductDetailIncomingList', param],
    queryFn: () => getProductDetailIncomingListApi(param),
    select: (data) =>
      data?.data?.result ?? defaultProductManagementDetailIncomingListMap,
    retry: false,
    enabled:
      param.productId !== 0 && !!param.franchiseId && param.franchiseId !== 0,
  });

  const { error } = result;

  useEffect(() => {
    if (error) {
      handleModal({
        isOpen: true,
        contents: error.message,
        type: 'alert',
        closeAction: () => errorCallback(),
      });
    }
  }, [error]);

  return result;
};
