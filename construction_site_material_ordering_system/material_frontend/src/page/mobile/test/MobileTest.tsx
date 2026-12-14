import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from './main/Main';

const MobileTest = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** we-oifmewaoimoia-wejfojnaow12310928-lkawelk */}
      {/* 테스트 (계정 초기화 기능) */}
      <Route key={key} path={'/'} element={<Main />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default MobileTest;
