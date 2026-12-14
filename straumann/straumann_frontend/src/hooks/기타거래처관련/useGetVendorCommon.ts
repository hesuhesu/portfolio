import { useQuery } from '@tanstack/react-query';
import { getVendorCommonApi } from '../../apis/기타거래처관련';
import { jwtInfo } from '../../common/state';
import { useAtomValue } from 'jotai';

export const useGetVendorCommon = (enabled: boolean = true) => {
  const jwt = useAtomValue(jwtInfo);
  return useQuery({
    queryKey: ['getVendorCommon', jwt],
    queryFn: () => getVendorCommonApi(),
    enabled: enabled,
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
