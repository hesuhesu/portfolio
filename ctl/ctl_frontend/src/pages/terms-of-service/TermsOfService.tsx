/**
 * @file 서비스 이용약관 라우트
 * @description PrivateLayout 하위 정적 약관 페이지
 */
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from './main/Main';

const TermsOfService = () => {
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

export default TermsOfService;
