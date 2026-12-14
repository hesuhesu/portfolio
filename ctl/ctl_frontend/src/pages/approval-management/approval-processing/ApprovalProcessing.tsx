import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from './main/Main';

const ApprovalProcessing = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 승인 처리 - 메인 */}
      <Route key={key} path={'/'} element={<Main />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default ApprovalProcessing;
