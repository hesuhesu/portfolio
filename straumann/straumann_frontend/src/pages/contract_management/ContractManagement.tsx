import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Detail from './detail/Detail';
import Main from './main/Main';
import Modify from './modify/Modify';
import Register from './register/Register';

const ContractManagement = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 게시판 메인 */}
      <Route key={key} path={'/'} element={<Main />} />

      {/* 게시판 등록 */}
      <Route key={key} path={'/register'} element={<Register />} />

      {/* 게시판 상세 */}
      <Route key={key} path={'/detail/:id'} element={<Detail />} />

      {/* 게시판 수정 */}
      <Route key={key} path={'/modify/:id'} element={<Modify />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default ContractManagement;
