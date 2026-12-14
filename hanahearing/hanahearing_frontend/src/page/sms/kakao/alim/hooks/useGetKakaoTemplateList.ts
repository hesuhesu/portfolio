import { useQuery } from '@tanstack/react-query';
import { postKakaoTemplatesListApi } from '../../../../../api/sms/sms';
import { GetKakaoTemplatesListForm } from '../../../interface';

export const useGetKakaoTemplateList = () => {
  return useQuery({
    queryKey: ['postKakaoTemplatesList'],
    queryFn: () => postKakaoTemplatesListApi(),
    select: (data) =>
      (data?.data?.result as GetKakaoTemplatesListForm | undefined)?.list ?? [],
  });
};
