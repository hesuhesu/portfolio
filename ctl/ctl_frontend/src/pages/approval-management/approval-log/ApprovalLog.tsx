/**
 * @file 승인 로그 라우트
 * @description GET /api/critical/log 목록 화면
 */
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from './main/Main';

const ApprovalLog = () => {
  const { key } = useLocation();

  return (
    <Routes>
      <Route key={key} path='/' element={<Main />} />
      <Route
        key={key}
        path='*'
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default ApprovalLog;
