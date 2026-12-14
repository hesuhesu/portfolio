import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from './main/Main';
import SelectedCompany from './selected-company/SelectedCompany';
import SelectedWorksite from './selected-worksite/SelectedWorksite';

const MobileLogin = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 로그인 step1 */}
      <Route key={key} path={'/'} element={<Main />} />

      {/* 회사선택 step2 */}
      <Route
        key={key}
        path={'/selected_company'}
        element={<SelectedCompany />}
      />

      {/* 현장선택 step3 */}
      <Route
        key={key}
        path={'/selected_worksite'}
        element={<SelectedWorksite />}
      />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default MobileLogin;
