import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tab, Tabs } from 'react-bootstrap';
import { useAtomValue } from 'jotai';
import { franchiseCodeAtom } from '../../../common/state';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import KakaoMatch from './alim/KakaoMatch';
import BrandTemplate from './brand/BrandTemplate';

type Tab = 'alim' | 'brand';

const KakaoManagement = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const navigate = useNavigate();
  const franchiseCode = useAtomValue(franchiseCodeAtom);
  const { searchParams, setSearchParams } = useDynamicSearchParams({
    tab: 'alim' as Tab,
  });

  // franchiseCode 'H'/'HH' 접근 제어 (직영 가맹점만). 위반 시 대시보드로 이동.
  useEffect(() => {
    if (franchiseCode && franchiseCode !== 'H' && franchiseCode !== 'HH') {
      navigate(`${URL}/dashboard`, { replace: true });
    }
  }, [franchiseCode, navigate, URL]);

  const tab: Tab = searchParams.tab === 'brand' ? 'brand' : 'alim';

  const handleSelectTab = (key: string | null) => {
    if (key === 'alim' || key === 'brand') {
      setSearchParams((prev) => ({ ...prev, tab: key }));
    }
  };

  return (
    <>
      <h3 className="page_title mb-20px">카카오 메시지 관리</h3>

      <Tabs
        activeKey={tab}
        className="my_tabs mb-20px"
        onSelect={handleSelectTab}
      >
        <Tab eventKey="alim" title="알림톡"></Tab>
        <Tab eventKey="brand" title="브랜드 메시지"></Tab>
      </Tabs>

      {tab === 'alim' ? <KakaoMatch /> : <BrandTemplate />}
    </>
  );
};

export default KakaoManagement;
