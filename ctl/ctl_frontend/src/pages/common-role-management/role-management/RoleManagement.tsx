import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from './main/Main';
import Register from './register/Register';
import Modify from './modify/Modify';
import Detail from './detail/Detail';

const RoleManagement = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 공통 룰 관리 - 룰 관리 - 메인 */}
      <Route key={key} path={'/'} element={<Main />} />

      {/* 공통 룰 관리 - 룰 관리 - 등록 */}
      <Route key={key} path={'/register'} element={<Register />} />

      {/* 공통 룰 관리 - 룰 관리 - 수정 */}
      <Route key={key} path={'/modify/:id'} element={<Modify />} />

      {/* 공통 룰 관리 - 룰 관리 - 상세 */}
      <Route key={key} path={'/detail/:id'} element={<Detail />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default RoleManagement;
