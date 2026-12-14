import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Start from './start/Start';
import Create from './create/Create';
import CreateSuccess from './create_success/CreateSuccess';
import Modify from './modify/Modify';
import ModifySuccess from './modify_success/ModifySuccess';
import NoticeAndAnnounce from './notice/NoticeAndAnnounce';
import StudentInquiry from './inquiry/StudentInquiry';
import TrainingFeeManagement from './training_fee_management/TrainingFeeManagement';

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

      {/* 수련비 관리 * */}
      <Route key={key} path={'/training-fee-management'} element={<TrainingFeeManagement />} />

      {/* 공지 및 알림 * */}
      <Route key={key} path={'/notice'} element={<NoticeAndAnnounce />} />

      {/* 수련생 문의 * */}
      <Route key={key} path={'/student-inquiry'} element={<StudentInquiry />} />

      <Route key={key} path={'*'} element={<Navigate to={`${URL}/not_found`} />} />
    </Routes>
  );
};

export default RegisterStamp;
