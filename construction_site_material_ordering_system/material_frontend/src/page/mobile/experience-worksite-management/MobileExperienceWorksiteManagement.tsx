import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Detail from './detail/Detail';
import Main from './main/Main';
import Member from './member/Member';
import Vendor from './vendor/Vendor';

const MobileExperienceWorksiteManagement = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 현장관리 */}
      <Route key={key} path={'/'} element={<Main />} />

      {/* 현장관리 상세 */}
      <Route key={key} path={'/detail/:id'} element={<Detail />} />

      {/* 멤버관리 */}
      <Route key={key} path={'/member/:id'} element={<Member />} />

      {/* 거래처관리 */}
      <Route key={key} path={'/vendor/:id'} element={<Vendor />} />
      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default MobileExperienceWorksiteManagement;
