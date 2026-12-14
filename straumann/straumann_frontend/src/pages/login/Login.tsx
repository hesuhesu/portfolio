import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import FindPassword from './find_password/FindPassword';
import Main from './main/Main';
import RegisterPassword from './register_password/RegisterPassword';

const Login = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 로그인 메인*/}
      <Route key={key} path={'/'} element={<Main />} />

      {/* 비밀번호 찾기 페이지 */}
      <Route key={key} path={'/find/password'} element={<FindPassword />} />

      {/* 비밀번호 등록 페이지 */}
      <Route
        key={key}
        path={'/register/password'}
        element={<RegisterPassword />}
      />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Login;
