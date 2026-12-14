import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Detail from './detail/Detail';
import Main from './main/Main';

const MobileContact = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 문의하기 */}
      <Route key={key} path={'/'} element={<Main />} />

      {/* 문의 상세 */}
      <Route key={key} path={'/detail/:id'} element={<Detail />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default MobileContact;
