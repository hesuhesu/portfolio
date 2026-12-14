import { Navigate, Route, Routes, useLocation } from 'react-router-dom';

const Login = () => {
  const { key } = useLocation();

  return (
    <Routes>
      {/* 로그인 * */}
      <Route key={key} path={'/'} element={<Intro />} />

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
