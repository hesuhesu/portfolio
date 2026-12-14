import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from './main/Main';

const PrivacyPolicy = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 개인정보 처리방침 - 메인 */}
      <Route key={key} path={'/'} element={<Main />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default PrivacyPolicy;
