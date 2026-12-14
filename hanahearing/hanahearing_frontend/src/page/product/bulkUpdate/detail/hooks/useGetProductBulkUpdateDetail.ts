import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { useEffect } from 'react';
import { getProductBulkUpdateDetailApi } from '../../../../../api/product/bulkUpdate';
import { useModal } from '../../../../../common/hooks/useModal';
import { ProductBulkUpdateDetailType } from '../../interface/detail';

/** 일괄적용 작업 상세 조회 */
export function useGetProductBulkUpdateDetail(
  productBulkUpdateId: number,
  errorCallback = () => {},
): UseQueryResult<ProductBulkUpdateDetailType | undefined> {
  const { handleModal } = useModal();

  const result = useQuery({
    queryKey: ['getProductBulkUpdateDetail', productBulkUpdateId],
    queryFn: () => getProductBulkUpdateDetailApi(productBulkUpdateId),
    select: (data) => {
      if (data?.data?.code !== '0000') {
        throw new Error(data?.data?.message ?? '상세 조회에 실패했습니다.');
      }
      return data?.data?.result as ProductBulkUpdateDetailType;
    },
    enabled: Number.isFinite(productBulkUpdateId) && productBulkUpdateId > 0,
    retry: false,
  });

  const { error, isError } = result;

  useEffect(() => {
    if (isError && error) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: error.message || '상세 조회에 실패했습니다.',
        callback: errorCallback,
      });
    }
  }, [isError, error]);

  return result;
}
