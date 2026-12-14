import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Apply from './apply/Apply';
import ServiceInquiry from './inquiry/ServiceInquiry';

const Service: React.FC = () => {
  const URL = import.meta.env.VITE_URL_PATH;
  const { key } = useLocation();

  return (
    <Routes>
      {/* 서비스 신청 * */}
      <Route key={key} path={'/apply'} element={<Apply />} />

      {/* 서비스 이용 문의 * */}
      <Route key={key} path={'/inquiry'} element={<ServiceInquiry />} />

      <Route key={key} path={'*'} element={<Navigate to={`${URL}/not_found`} />} />
    </Routes>
  );
};

export default Service;
