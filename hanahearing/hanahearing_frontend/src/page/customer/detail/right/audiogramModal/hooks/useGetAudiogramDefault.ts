import { useQuery } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { getCustomerAudiogramDefaultApi } from '../../../../../../api/customer/rightAudiogram';

export default function useGetAudiogramDefault() {
  const { id: customerId } = useParams();
  const navigate = useNavigate();

  if (customerId && isNaN(Number(customerId))) {
    navigate(-1);
  }

  return useQuery({
    queryFn: () => getCustomerAudiogramDefaultApi(customerId || '0'),
    queryKey: ['getAudiogramDefault', customerId],
    select: (res) => res.data.result,
    enabled: customerId !== '0',
  });
}
