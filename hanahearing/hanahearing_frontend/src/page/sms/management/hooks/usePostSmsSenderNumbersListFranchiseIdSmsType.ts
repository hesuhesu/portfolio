import { useQuery } from '@tanstack/react-query';
import { postSmsSenderNumbersListFranchiseIdSmsTypeApi } from '../../../../api/sms/sms';
import { PostSmsSenderNumbersListFranchiseIdSmsTypeApiForm } from '../../interface/index';

export const usePostSmsSenderNumbersListFranchiseIdSmsType = ({
  data,
  smsType,
}: {
  data: PostSmsSenderNumbersListFranchiseIdSmsTypeApiForm;
  smsType: string;
}) => {
  return useQuery({
    queryKey: ['postSmsSenderNumbersListFranchiseIdSmsType', data, smsType],
    queryFn: () => postSmsSenderNumbersListFranchiseIdSmsTypeApi(data, smsType),
    enabled: data?.franchiseId !== null && smsType !== null,
    select: (data) => data?.data?.result ?? [],
  });
};
