import { useQuery } from '@tanstack/react-query';
import { getKakaoTemplatesMatchApi } from '../../../../../api/sms/sms';
import { GetKakaoTemplatesMatchFormItem } from '../../../interface';

export const useGetKakaoTemplateMatch = (franchiseId: number | null) => {
  return useQuery({
    queryKey: ['getKakaoTemplatesMatch', franchiseId],
    queryFn: () => getKakaoTemplatesMatchApi({ franchiseId }),
    enabled: !!franchiseId,
    select: (data) =>
      (data?.data?.result as GetKakaoTemplatesMatchFormItem[] | undefined) ??
      [],
  });
};
