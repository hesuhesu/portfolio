import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { Tooltip } from 'react-tooltip';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';
import Tab1 from './Tab1';
import Tab2 from './Tab2';
import Tab3 from './Tab3';
import Tab4 from './Tab4';

const EmaManage: React.FC = () => {
  const location = useLocation();
  const { goToNavigation } = useGoToNavigation();

  const segments = location.pathname.split('/');
  const lastSegment = segments[segments.length - 1];
  const tabKeys = ['tab1', 'tab2', 'tab3', 'tab4'];
  const activeTab = tabKeys.includes(lastSegment) ? lastSegment : 'tab1';

  const handleMoveTab = (key: string | null) => {
    if (!key) return;
    goToNavigation(`app/ema_manage/${key}`, {}, false);
  };

  return (
    <>
      <Tooltip id="table-tooltip" place="top-start" className="" />

      <h3 className="page_title mb-15px">청취기록 문항 관리</h3>

      <Tabs
        className="my_tabs mb-20px"
        activeKey={activeTab}
        onSelect={handleMoveTab}
      >
        <Tab eventKey="tab1" title="질문 관리" />
        <Tab eventKey="tab2" title="분기 규칙" />
        <Tab eventKey="tab3" title="적립금 관리" />
        <Tab eventKey="tab4" title="월간 리포트 설정" />
      </Tabs>

      <Routes>
        <Route key={location.key} path="/tab1" element={<Tab1 />} />
        <Route key={location.key} path="/tab2" element={<Tab2 />} />
        <Route key={location.key} path="/tab3" element={<Tab3 />} />
        <Route key={location.key} path="/tab4" element={<Tab4 />} />
        <Route
          key={location.key}
          path="*"
          element={<Navigate to="tab1" replace />}
        />
      </Routes>
    </>
  );
};

export default EmaManage;
