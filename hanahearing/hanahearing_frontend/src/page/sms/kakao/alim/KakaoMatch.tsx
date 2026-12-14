import { useEffect, useRef } from 'react';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom, jwtInfo } from '../../../../common/state';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useGetFranchiseUserIdFranchise } from '../../../franchise/main/hooks/useGetFranchiseUserIdFranchise';
import { useGetKakaoTemplateMatch } from './hooks/useGetKakaoTemplateMatch';
import KakaoMatchTable from './features/KakaoMatchTable';

const KakaoMatch = () => {
  const jwt = useAtomValue(jwtInfo);
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { data: getFranchiseUserIdFranchise } = useGetFranchiseUserIdFranchise(
    Number(jwt?.userId),
  );

  const { searchParams, setSearchParams } = useDynamicSearchParams({
    franchiseId:
      franchiseId ??
      Number(getFranchiseUserIdFranchise?.[0]?.franchiseId) ??
      null,
  });

  const lastAtomFranchiseRef = useRef<number | null>(null);

  // 헤더 센터 변경·최초 로드 시 URL franchiseId 동기화
  useEffect(() => {
    if (!franchiseId) return;
    if (lastAtomFranchiseRef.current === franchiseId) return;
    lastAtomFranchiseRef.current = franchiseId;
    setSearchParams((prev) => ({ ...prev, franchiseId }));
  }, [franchiseId, setSearchParams]);

  const currentFranchiseId = searchParams.franchiseId ?? null;

  const { data: matchRows = [] } = useGetKakaoTemplateMatch(currentFranchiseId);

  return (
    <>
      <div
        className="warning_box d-flex align-items-center mb-15px"
        style={{ width: 'fit-content' }}
      >
        <img
          src={process.env.PUBLIC_URL + '/assets/icons/img_pop01.svg'}
          alt=""
        />
        <span>
          SMS 자동발송 타입별로 사용할 알림톡 템플릿을 매칭합니다. 매칭된
          템플릿이 있어야 알림톡이 발송됩니다.
        </span>
      </div>

      <KakaoMatchTable franchiseId={currentFranchiseId} rows={matchRows} />
    </>
  );
};

export default KakaoMatch;
