import { useQuery } from '@tanstack/react-query';
import { firstCallApi } from '../../../../../api/dashboard/call_history';

export const useFirstCall = () => {
  return useQuery({
    queryKey: ['firstCall'],
    queryFn: () => firstCallApi(),
  });
};
