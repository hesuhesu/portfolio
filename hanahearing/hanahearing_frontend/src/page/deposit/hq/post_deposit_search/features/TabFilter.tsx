import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { GetPostpaidFranchiseIdApiForm } from '../../../interface/post_deposit';

const TabFilter = ({
  searchParams,
  setSearchParams,
}: {
  searchParams: GetPostpaidFranchiseIdApiForm;
  setSearchParams: (params: GetPostpaidFranchiseIdApiForm) => void;
}) => {
  return (
    <div className="d-flex align-items-center justify-content-between">
      <Tabs
        activeKey={
          searchParams?.isActive === null ? '' : String(searchParams.isActive)
        } // 🔥 현재 선택된 탭 상태값 반영
        onSelect={(key) => {
          let isActiveValue: boolean | string;
          if (key === 'true') isActiveValue = true;
          else if (key === 'false') isActiveValue = false;
          else isActiveValue = '';
          setSearchParams({
            ...searchParams,
            isActive: String(isActiveValue),
            pageNo: 1,
          });
        }}
        className="my_tabs mb-20px"
      >
        <Tab eventKey="" title="전체">
          <div className="tab-content"></div>
        </Tab>
        <Tab eventKey="false" title="미수금 내역">
          <div className="tab-content"></div>
        </Tab>
        <Tab eventKey="true" title="결제완료 내역​">
          <div className="tab-content"></div>
        </Tab>
      </Tabs>
    </div>
  );
};

export default TabFilter;
