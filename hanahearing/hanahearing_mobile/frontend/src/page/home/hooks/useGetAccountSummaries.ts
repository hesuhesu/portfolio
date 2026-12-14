import { useQuery } from '@tanstack/react-query';
import { postAuthAccountsApi } from '@/api/auth';
import { readAccountList } from '@/common/utils/deviceStore';

/** accountList JWT로 센터·고객 목록 조회 */
export function useGetAccountSummaries() {
  const accountList = readAccountList();

  return useQuery({
    queryKey: ['accountSummaries', accountList.map((item) => item.accessToken)],
    queryFn: async () => {
      const res = await postAuthAccountsApi({ accountList });
      if (res?.code === '0000' && res.result) {
        return res.result;
      }
      throw new Error(res?.message ?? '계정 정보 조회에 실패했습니다.');
    },
    enabled: accountList.length > 0,
  });
}
