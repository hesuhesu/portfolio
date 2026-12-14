import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from './main/Main';

const BusinessManagement = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 업무 진행 현황 - 메인 */}
      <Route key={key} path={'/'} element={<Main />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default BusinessManagement;
