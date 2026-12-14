import { useQuery } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { getBoardNoticeCreateAuthApi } from '../../../../api/board/announcement';
import { franchiseIdAtom, jwtInfo } from '../../../../common/state';

/** 가맹·직원 계정: 공지 작성 권한 여부 (본부 role=1 은 호출하지 않음) */
export function useGetBoardNoticeCreateAuth() {
  const jwt = useAtomValue(jwtInfo);
  const franchiseId = useAtomValue(franchiseIdAtom);
  const fid = franchiseId != null ? Number(franchiseId) : 0;
  const enabled = jwt?.role !== '1' && Number.isFinite(fid) && fid > 0;

  return useQuery({
    queryKey: ['getBoardNoticeCreateAuth', fid],
    queryFn: () => getBoardNoticeCreateAuthApi(fid),
    enabled,
    select: (res) => {
      const d = res?.data;
      if (
        d &&
        'code' in d &&
        String(d.code) === '0000' &&
        d &&
        'result' in d &&
        d.result != null
      ) {
        return Boolean((d.result as { isAuth?: boolean }).isAuth);
      }
      return false;
    },
  });
}
