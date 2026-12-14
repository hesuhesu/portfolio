import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from './main/Main';
import FindPassword from './find-password/FindPassword';

const Login = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 로그인 - 메인 */}
      <Route key={key} path={'/'} element={<Main />} />

      {/* 로그인 - 비밀번호 찾기 */}
      <Route key={key} path={'/find-password'} element={<FindPassword />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Login;
