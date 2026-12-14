import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { useLocation } from 'react-router-dom';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';

export default function BillSearchTab() {
  const { pathname } = useLocation();
  const { goToNavigation } = useGoToNavigation();

  const getActiveKey = () => {
    if (pathname.includes('invoice')) return 'invoice';
    if (pathname.includes('spec')) return 'spec';

    return '';
  };

  const clickTab = (path: string) => {
    goToNavigation(`mobile/bill/search/${path}`, {}, false);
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
