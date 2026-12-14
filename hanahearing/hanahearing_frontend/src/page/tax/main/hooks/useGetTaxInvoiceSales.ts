import { useQuery } from '@tanstack/react-query';
import { DefaultResType } from '../../../../common/types/response';
import {
  defaultTaxSearchMap,
  TaxSearchMapType,
  TaxSearchSearchParamType,
} from '../../interface';
import { getTaxInvoiceSalesApi } from '../../../../api/tax';
import { useEffect } from 'react';
import { useModal } from '../../../../common/hooks/useModal';

export default function useGetTaxInvoiceSales(
  param: TaxSearchSearchParamType,
  errorCallback: () => any = () => {},
) {
  const { handleModal } = useModal();

  const result = useQuery<
    DefaultResType<{ list: TaxSearchMapType; listFranchiseId?: number }>,
    Error,
    TaxSearchMapType
  >({
    queryFn: () => getTaxInvoiceSalesApi(param),
    queryKey: ['getTaxInvoiceSales', param],
    select: (res) => {
      const r = res.data.result as
        | { list: TaxSearchMapType; listFranchiseId?: number }
        | undefined;
      if (!r?.list) return defaultTaxSearchMap;
      return {
        ...r.list,
        listFranchiseId: r.listFranchiseId ?? null,
      } as TaxSearchMapType;
    },
    enabled: param.franchiseId != null && param.franchiseId !== '',
    retry: false,
  });

  const { error } = result;

  useEffect(() => {
    if (error) {
      handleModal({
        isOpen: true,
        contents: (error as unknown as DefaultResType).data.message,
        type: 'alert',
        closeAction: () => {
          errorCallback();
        },
      });
    }
  }, [error]);

  return result;
}
