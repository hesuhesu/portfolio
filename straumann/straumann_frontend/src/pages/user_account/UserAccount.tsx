import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Customer from './customer/Customer';
import Manager from './manager/Manager';

const UserAccount = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 사용자 계정 관리 메인*/}

      <Route key={key} path={'/customer'} element={<Customer />} />

      <Route key={key} path={'/manager'} element={<Manager />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default UserAccount;
