import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Main from './main/Main';
import Detail from './detail/Detail';
import Register from './register/Register';
import Modify from './modify/Modify';

const URL = process.env.REACT_APP_URL_PATH ?? '';

const Announcement: React.FC = () => {
  const { key } = useLocation();

  return (
    <Routes>
      {/* ------- 공통 ------- * */}
      {/* 공지사항 조회 * */}
      <Route key={key} path={'/main'} element={<Main />} />
      {/* 공지사항 상세 * */}
      <Route key={key} path={'/detail/:id'} element={<Detail />} />

      {/* ------- HQ ------- * */}
      {/* 공지사항 등록 * */}
      <Route key={key} path={'/register'} element={<Register />} />
      {/* 공지사항 수정 * */}
      <Route key={key} path={'/modify/:id'} element={<Modify />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Announcement;
