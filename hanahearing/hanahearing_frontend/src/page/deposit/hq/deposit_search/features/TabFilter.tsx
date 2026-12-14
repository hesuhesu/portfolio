import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { GetDepositApiForm } from '../../../interface/deposit';

const TabFilter = ({
  searchParams,
  setSearchParams,
  setSelectDepositId,
}: {
  searchParams: GetDepositApiForm;
  setSearchParams: (params: GetDepositApiForm) => void;
  setSelectDepositId: (data?: { id: number; type: string }) => any;
}) => {
  return (
    <div className="d-flex align-items-center justify-content-between">
      <Tabs
        activeKey={searchParams.type ?? ''}
        onSelect={(key) => {
          setSearchParams({ ...searchParams, type: key ?? '', page: 1 });
          setSelectDepositId();
        }}
        className="my_tabs mb-20px"
      >
        <Tab eventKey="" title="전체">
          <div className="tab-content"></div>
        </Tab>
        <Tab eventKey="DEPOSIT" title="입금내역">
          <div className="tab-content"></div>
        </Tab>
        <Tab eventKey="SPEND" title="사용내역">
          <div className="tab-content"></div>
        </Tab>
        <Tab eventKey="CANCEL_DEPOSIT" title="입금취소내역">
          <div className="tab-content"></div>
        </Tab>
        <Tab eventKey="REFUND" title="환불내역">
          <div className="tab-content"></div>
        </Tab>
      </Tabs>
    </div>
  );
};

export default TabFilter;
