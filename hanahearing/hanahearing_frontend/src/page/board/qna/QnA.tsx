import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Main from './main/Main';
import Detail from './detail/Detail';
import Register from './register/Register';
import Modify from './modify/Modify';

const QnA: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 1:1 문의 * */}
      <Route key={key} path={'/main'} element={<Main />} />
      {/* 1:1 문의 상세 * */}
      <Route key={key} path={'/detail/:id'} element={<Detail />} />
      {/* 1:1 문의 등록 * */}
      <Route key={key} path={'/register'} element={<Register />} />
      {/* 1:1 문의 수정 * */}
      <Route key={key} path={'/modify/:id'} element={<Modify />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default QnA;
