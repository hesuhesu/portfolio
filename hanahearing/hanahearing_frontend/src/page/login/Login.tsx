import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Main from './main/Login';
import FindId from './find_id/FindId';
import FindIdSuccess from './find_id/features/Success';
import FindIdFail from './find_id/features/Fail';
import FindPassword from './find_password/FindPassword';
import FindPasswordSuccess from './find_password/features/Success';
import MemberTerm from './sign_up/features/MemberTerm';
import MemberSignUp from './sign_up/MemberSignUp';

const Login: React.FC = () => {
  const { key } = useLocation();

  return (
    <Routes>
      {/* 로그인 * */}
      <Route key={key} path={'/'} element={<Main />} />

      {/* 아이디 찾기 * */}
      <Route key={key} path={'/find_id'} element={<FindId />} />
      <Route key={key} path={'/find_id/success'} element={<FindIdSuccess />} />
      <Route key={key} path={'/find_id/fail'} element={<FindIdFail />} />

      {/* 비밀번호 찾기 * */}
      <Route key={key} path={'/find_password'} element={<FindPassword />} />
      <Route
        key={key}
        path={'/find_password/success'}
        element={<FindPasswordSuccess />}
      />

      {/* 회원 가입 * */}
      <Route key={key} path={'/member_term'} element={<MemberTerm />} />
      <Route key={key} path={'/member_sign_up'} element={<MemberSignUp />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={'/hana/not_found'} />}
      />
    </Routes>
  );
};

export default Login;
