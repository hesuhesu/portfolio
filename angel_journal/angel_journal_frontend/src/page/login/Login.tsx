import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import FindId from './find_id/FindId';
import FindIdResult from './find_id_result/FindIdResult';
import FindPw from './find_pw/FindPw';
import FindPwResult from './find_pw_result/FindPwResult';
import Main from './main/Main';
import SignUp from './sign_up/SignUp';

const Login: React.FC = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** 로그인 */}
      <Route key={key} path={'/'} element={<Main />} />

      {/** 아이디 찾기 */}
      <Route key={key} path={'/find_id'} element={<FindId />} />
      <Route key={key} path={'/find_id/result'} element={<FindIdResult />} />

      {/** 비밀번호 찾기 */}
      <Route key={key} path={'/find_pw'} element={<FindPw />} />
      <Route key={key} path={'/find_pw/result'} element={<FindPwResult />} />

      {/** 회원가입 */}
      <Route key={key} path={'/sign_up'} element={<SignUp />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Login;
