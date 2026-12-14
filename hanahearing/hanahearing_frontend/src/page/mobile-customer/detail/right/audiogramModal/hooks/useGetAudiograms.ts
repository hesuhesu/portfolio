import { useQuery } from '@tanstack/react-query';
import { getCustomerAudiogramsApi } from '../../../../../../api/customer/rightAudiogram';

interface Props {
  customerId: string | undefined;
}

export default function useGetAudiograms(props: Props) {
  const { customerId } = props;

  return useQuery({
    queryFn: () => getCustomerAudiogramsApi(customerId || '0'),
    queryKey: ['getAudiograms', customerId],
    select: (res) => res.data.result,
    enabled:
      customerId !== undefined &&
      !isNaN(Number(customerId)) &&
      customerId !== '0',
  });
}
