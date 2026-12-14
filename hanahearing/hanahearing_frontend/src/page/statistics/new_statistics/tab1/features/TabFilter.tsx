import { Tab, Tabs } from 'react-bootstrap';
import { Tooltip } from 'react-tooltip';
import { useLocation, useNavigate } from 'react-router-dom';

const TabFilter = ({ string }: { string: string }) => {
  const navigate = useNavigate();
  const { search } = useLocation();
  return (
    <>
      <Tooltip id="table-tooltip" place="top-start" className="" />

      <h3 className="page_title mb-20px">매출입 통계</h3>

      <div className="flex-start-between flex-wrap">
        <Tabs
          className="my_tabs mb-20px"
          activeKey={string}
          onSelect={(k) => {
            if (!k) return;
            navigate(
              `${process.env.PUBLIC_URL}/statistics/new-statistics/${k}${search}`,
            );
          }}
        >
          <Tab eventKey="tab1" title="직영데이터입력"></Tab>
          <Tab eventKey="tab2" title="직영 비용구조분석"></Tab>
          <Tab eventKey="tab3" title="직영광고분석"></Tab>
          <Tab eventKey="tab4" title="가맹점 모니터링"></Tab>
          <Tab eventKey="tab5" title="직영점비교"></Tab>
          <Tab eventKey="tab6" title="손익분석"></Tab>
        </Tabs>
      </div>
    </>
  );
};

export default TabFilter;
