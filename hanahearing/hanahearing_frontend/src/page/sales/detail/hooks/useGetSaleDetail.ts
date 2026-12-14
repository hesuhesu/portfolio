import { useQuery } from '@tanstack/react-query';
import { DefaultResType } from '../../../../common/types/response';
import { SaleType } from '../../interface';
import { getSaleDetailApi } from '../../../../api/sale';
import { useModal } from '../../../../common/hooks/useModal';
import { useEffect } from 'react';

export default function useGetSaleDetail(
  saleId: number,
  experienceId: number | null,
  errorCallback = () => {},
) {
  const { handleModal } = useModal();

  const result = useQuery<DefaultResType<SaleType>, Error, SaleType>({
    queryFn: () => getSaleDetailApi(saleId, experienceId),
    queryKey: ['getSaleDetail', saleId, experienceId],
    select: (res) => res.data.result,
    retry: false,
    enabled: saleId > 0 || (experienceId != null && experienceId > 0),
  });

  const { error } = result;

  useEffect(() => {
    if (error) {
      handleModal({
        isOpen: true,
        contents: (error as any).data.message,
        type: 'alert',
        closeAction: () => errorCallback(),
      });
    }
  }, [error]);

  return result;
}
