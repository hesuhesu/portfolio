import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { getProductDetailApi } from '../../../../../api/product/management';
import {
  defaultProductManagementDetailMap,
  ProductManagementDetailMapType,
} from '../../interface/detail';
import { useEffect } from 'react';
import { useModal } from '../../../../../common/hooks/useModal';

export const useGetProductDetail = (
  param: number,
  errorCallback = () => {},
): UseQueryResult<ProductManagementDetailMapType> => {
  const { handleModal } = useModal();

  const result = useQuery({
    queryKey: ['getProductDetail', param],
    queryFn: () => getProductDetailApi(param),
    select: (data) => data?.data?.result ?? defaultProductManagementDetailMap,
    retry: false,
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
