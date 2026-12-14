import { useQuery } from '@tanstack/react-query';
import { getHqInvoiceStatementApi } from '../../../../api/bill/search';
import { GetHqInvoiceStatementApiForm } from '../../interface/search';
import dayjs from 'dayjs';

export const useGetHqInvoiceStatement = (
  data: GetHqInvoiceStatementApiForm,
) => {
  return useQuery({
    queryFn: () =>
      getHqInvoiceStatementApi({
        ...data,
        fromDate: dayjs(data.fromDate).startOf('month').format('YYYY-MM-DD'),
        toDate: dayjs(data.toDate).startOf('month').format('YYYY-MM-DD'),
      }),
    queryKey: ['getHqInvoiceStatement', data],
    enabled: !!data?.franchiseId,
    select: (data) => data?.data.result ?? [],
  });
};
