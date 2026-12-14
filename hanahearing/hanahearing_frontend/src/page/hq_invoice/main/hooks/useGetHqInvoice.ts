import { useQuery } from '@tanstack/react-query';
import { GetHqInvoiceApiForm } from '../interface';
import { getHqInvoiceApi } from '../../../../api/hq_invoice';

export const useGetHqInvoice = (data: GetHqInvoiceApiForm) => {
  return useQuery({
    queryKey: ['getHqInvoice', data],
    queryFn: () =>
      getHqInvoiceApi({ ...data, isActive: data.isActive ? false : true }),

    select: (data) => data?.data?.result ?? [],
  });
};
