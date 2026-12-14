import { useState } from 'react';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import KakaoMatchTable from '../../../../page/sms/kakao/alim/features/KakaoMatchTable';
import { useGetKakaoTemplateMatch } from '../../../../page/sms/kakao/alim/hooks/useGetKakaoTemplateMatch';
import BrandTemplate from '../../../../page/sms/kakao/brand/BrandTemplate';

type SubTab = 'alim' | 'brand';

interface Tab5KakaoProps {
  selectFranchise: number | null;
}

/**
 * 본부 가맹점 관리 페이지 탭 5 — 카카오 메시지 관리.
 * 좌측 FranchiseList에서 선택한 selectFranchise를 기준으로 알림톡/브랜드 메시지 관리.
 * 가맹점 사이드바 진입용 KakaoMatch.tsx와 동일 기능이지만,
 * franchiseIdAtom/jwt 의존성 없이 prop으로 직접 전달받음.
 */
const Tab5Kakao = ({ selectFranchise }: Tab5KakaoProps) => {
  const [subTab, setSubTab] = useState<SubTab>('alim');
  const { data: matchRows = [] } = useGetKakaoTemplateMatch(selectFranchise);

  const handleSelectTab = (key: string | null) => {
    if (key === 'alim' || key === 'brand') {
      setSubTab(key);
    }
  };

  return (
    <>
      <Tabs
        activeKey={subTab}
        className="my_tabs mb-20px"
        onSelect={handleSelectTab}
      >
        <Tab eventKey="alim" title="알림톡"></Tab>
        <Tab eventKey="brand" title="브랜드 메시지"></Tab>
      </Tabs>

      {subTab === 'alim' ? (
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

          <KakaoMatchTable franchiseId={selectFranchise} rows={matchRows} />
        </>
      ) : (
        <BrandTemplate />
      )}
    </>
  );
};

export default Tab5Kakao;
