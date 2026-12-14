import { useQuery } from '@tanstack/react-query';
import { GetSmsDataListApiForm } from '../../interface/index';
import { getSmsDataListApi } from '../../../../api/sms/sms';

export const useGetSmsDataList = (data: GetSmsDataListApiForm) => {
  return useQuery({
    queryKey: ['getSmsDataList', data],
    queryFn: () =>
      getSmsDataListApi({
        ...data,
      }),
    enabled: !!data.franchiseId && !!data?.smsType,
    select: (data) => data?.data?.result ?? [],
  });
};
