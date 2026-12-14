import { useQuery } from '@tanstack/react-query';
import { PostSmsTemplatesListFranchiseIdApiForm } from '../../interface/index';
import { postSmsTemplatesListFranchiseIdApi } from '../../../../api/sms/sms';

export const usePostSmsTemplatesListFranchiseId = (
  data: PostSmsTemplatesListFranchiseIdApiForm,
) => {
  return useQuery({
    queryKey: [
      'postSmsTemplatesListFranchiseId',
      data?.franchiseId,
      data?.smsType,
      data?.keyword,
    ],
    queryFn: () => postSmsTemplatesListFranchiseIdApi(data),
    enabled: data?.franchiseId !== null && data?.smsType !== null,
    select: (data) => data?.data?.result ?? [],
  });
};
