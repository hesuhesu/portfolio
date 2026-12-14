import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Start from './start/Start';
import Create from './create/Create';
import CreateSuccess from './create_success/CreateSuccess';
import Modify from './modify/Modify';
import ModifySuccess from './modify_success/ModifySuccess';

const RegisterStamp: React.FC = () => {
  const URL = import.meta.env.VITE_URL_PATH;
  const { key } = useLocation();

  return (
    <Routes>
      {/* 시작 * */}
      <Route key={key} path={'/start'} element={<Start />} />

      {/* 생성 * */}
      <Route key={key} path={'/create'} element={<Create />} />

      {/* 생성 성공 * */}
      <Route key={key} path={'/create/success'} element={<CreateSuccess />} />

      {/* 등록 * */}
      <Route key={key} path={'/modify/:id'} element={<Modify />} />

      {/* 등록 성공 * */}
      <Route key={key} path={'/modify/success'} element={<ModifySuccess />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default RegisterStamp;
