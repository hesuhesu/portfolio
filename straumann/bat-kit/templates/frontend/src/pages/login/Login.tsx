import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Main from './main/Main';

/** 로그인 영역 라우트 — API 연동 전 Main 스텁만 제공 */
const Login = () => {
  const { key } = useLocation();
  const base = import.meta.env.VITE_BASE_URL ?? '';

  return (
    <Routes>
      <Route key={key} path={'/'} element={<Main />} />
      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${base}/not_found`} replace />}
      />
    </Routes>
  );
};

export default Login;
