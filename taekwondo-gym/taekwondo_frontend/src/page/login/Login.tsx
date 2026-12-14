import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Intro from './intro/Intro';
import Signup from './sign_up/SignUp';
import SignUpComplete from './sign_up_complete/SignUpComplete';
import ForgotAccount from './find_account/forgotaccount';
;

const Login = () => {
  const URL = import.meta.env.VITE_URL_PATH;
  const { key } = useLocation();

  return (
    <Routes>
      {/* 로그인 * */}
      <Route key={key} path={'/intro'} element={<Intro />} />

      {/** 회원가입 */}
      <Route key={key} path={'/signup'} element={<Signup />} />

      {/** 회원가입 성공 */}
      <Route key={key} path={'/signup_complete'} element={<SignUpComplete />} />

      {/* 아이디 찾기 * */}
      <Route key={key} path={'/forgot_account'} element={<ForgotAccount />} />

      <Route path="/" element={<Navigate to="intro" replace />} />
      <Route key={key} path={'*'} element={<Navigate to={`${URL}/not_found`} />} />
    </Routes>
  );
};

export default Login;
