import { useQuery } from '@tanstack/react-query';
import { DefaultResType } from '../../../../common/types/response';
import { TaxDetailMapType, TaxDetailSearchParamType } from '../../interface';
import { getTaxInvoiceDetailApi } from '../../../../api/tax';

export default function useGetTaxInvoiceDetail(
  param: TaxDetailSearchParamType,
) {
  return useQuery<DefaultResType<TaxDetailMapType>, Error, TaxDetailMapType>({
    queryFn: () => getTaxInvoiceDetailApi(param),
    queryKey: ['getTaxInvoiceDetail', param.franchiseId, param.ntssendKey],
    select: (res) => res.data.result,
    enabled: param.franchiseId !== '-1' && param.ntssendKey !== '',
  });
}
