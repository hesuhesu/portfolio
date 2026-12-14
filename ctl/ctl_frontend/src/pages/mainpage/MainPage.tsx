import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from './main/Main';

const MainPage = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 메인페이지 - 메인 */}
      <Route key={key} path={'/'} element={<Main />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default MainPage;
