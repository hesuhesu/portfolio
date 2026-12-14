import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { useLocation } from 'react-router-dom';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';

/** 청구서(fromDate/toDate) ↔ 명세서(startAt/endAt) 탭 이동 시 기간·센터를 URL에 맞게 옮긴다. */
function mapQueryForBillSearchTab(
  current: URLSearchParams,
  target: 'invoice' | 'spec',
): string {
  const next = new URLSearchParams();

  const periodStart = current.get('fromDate') ?? current.get('startAt') ?? '';
  const periodEnd = current.get('toDate') ?? current.get('endAt') ?? '';

  if (target === 'invoice') {
    if (periodStart) next.set('fromDate', periodStart);
    if (periodEnd) next.set('toDate', periodEnd);
  } else {
    if (periodStart) next.set('startAt', periodStart);
    if (periodEnd) next.set('endAt', periodEnd);
  }

  const franchiseId = current.get('franchiseId');
  if (franchiseId !== null && franchiseId !== '') {
    next.set('franchiseId', franchiseId);
  }

  next.set('pageNo', '1');

  return next.toString();
}

export default function BillSearchTab() {
  const { pathname, search } = useLocation();
  const { goToNavigation } = useGoToNavigation();

  const getActiveKey = () => {
    if (pathname.includes('invoice')) return 'invoice';
    if (pathname.includes('spec')) return 'spec';

    return '';
  };

  const clickTab = (path: string) => {
    if (path !== 'invoice' && path !== 'spec') return;
    const mapped = mapQueryForBillSearchTab(new URLSearchParams(search), path);
    const suffix = mapped.length > 0 ? `?${mapped}` : '';
    goToNavigation(`bill/search/${path}${suffix}`, {}, false);
  };

  return (
    <Tabs
      defaultActiveKey="청구서"
      className="my_tabs mb-20px"
      activeKey={getActiveKey()}
      onSelect={(k) => k && clickTab(k)}
    >
      <Tab eventKey={'invoice'} title={'청구서'}></Tab>
      <Tab eventKey={'spec'} title={'명세서'}></Tab>
    </Tabs>
  );
}
