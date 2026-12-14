import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from './main/Main';

const DailyReport = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 데일리 리포트 - 메인 */}
      <Route key={key} path={'/'} element={<Main />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default DailyReport;
