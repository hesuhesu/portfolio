import { useQuery } from '@tanstack/react-query';
import { DefaultResType } from '../../../../../common/types/response';
import { useParams } from 'react-router-dom';
import { InquiryListType, InquiryReqType } from '../interface';
import { getCustomerConsultApi } from '../../../../../api/customer/consult';

export default function useGetCustomerConsult(param: InquiryReqType) {
  const { id: customerId } = useParams();
  const p: InquiryReqType = {
    customerId: Number(customerId) ?? 0,
    limit: param.limit ?? 10,
    pageNo: param.pageNo,
  };

  return useQuery<DefaultResType<InquiryListType>, Error, InquiryListType>({
    queryFn: () => getCustomerConsultApi(p),
    queryKey: ['useGetCustomerConsult', p.pageNo],
    select: (res) => res.data.result,
    enabled: p.customerId !== 0,
  });
}
