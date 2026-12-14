import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from './main/Main';

const ExperienceDashboard = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 대시보드 */}
      <Route key={key} path={'/'} element={<Main />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default ExperienceDashboard;
