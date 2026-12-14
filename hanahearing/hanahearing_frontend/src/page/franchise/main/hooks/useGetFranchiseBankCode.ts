import { useQuery } from '@tanstack/react-query';
import {
  getFranchiseApi,
  getFranchiseBankCodeApi,
} from '../../../../api/franchise/main';

export const useGetFranchiseBankCode = () => {
  return useQuery({
    queryKey: ['getFranchiseBankCode'],
    queryFn: () => getFranchiseBankCodeApi(),
    select: (data) => data?.data?.result ?? [],
  });
};
