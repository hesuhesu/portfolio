import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import MyInfo from './my-info/MyInfo';
import JournalUsageStatus from './journal-usage-status/JournalUsageStatus';
import Setting from './setting/Setting';
const Menu: React.FC = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** 내 정보 확인 */}
      <Route key={key} path={'/my-info'} element={<MyInfo />} />
      {/** 일지 사용 현황 */}
      <Route
        key={key}
        path={'/journal-usage-status'}
        element={<JournalUsageStatus />}
      />
      {/** 환경설정 */}
      <Route key={key} path={'/setting'} element={<Setting />} />
      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Menu;
