import { useQuery } from '@tanstack/react-query';
import { DefaultResType } from '../../../../common/types/response';
import {
  TaxDetailItemElementType,
  TaxDetailSearchParamType,
} from '../../interface';
import { getTaxInvoiceItemApi } from '../../../../api/tax';

export default function useGetTaxInvoiceDetailItem(
  param: TaxDetailSearchParamType,
) {
  return useQuery<
    DefaultResType<TaxDetailItemElementType[]>,
    Error,
    TaxDetailItemElementType[]
  >({
    queryFn: () => getTaxInvoiceItemApi(param),
    queryKey: ['getTaxInvoiceItem', param],
    select: (res) => res.data.result,
    enabled:
      param.franchiseId !== '-1' &&
      param.ntssendKey !== '' &&
      param.writeDate !== '',
  });
}
