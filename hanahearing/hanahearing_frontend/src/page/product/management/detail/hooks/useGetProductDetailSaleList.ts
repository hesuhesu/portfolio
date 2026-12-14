import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getProductDetailSaleListApi } from '../../../../../api/product/management';
import {
  ProductManagementDetailSaleListMapType,
  ProductManagementDetailSubInfoSearchParamType,
} from '../../interface/detail';
import { useEffect } from 'react';
import { useModal } from '../../../../../common/hooks/useModal';
import { defaultSaleListMap } from '../../../../sales/interface';

export const useGetProductDetailSaleList = (
  param: ProductManagementDetailSubInfoSearchParamType,
  errorCallback = () => {},
): UseQueryResult<ProductManagementDetailSaleListMapType> => {
  const { handleModal } = useModal();

  const result = useQuery({
    queryKey: ['getProductDetailSaleList', param],
    queryFn: () => getProductDetailSaleListApi(param),
    select: (data) => data?.data?.result ?? defaultSaleListMap,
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
