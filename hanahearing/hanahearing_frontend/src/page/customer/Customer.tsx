import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Management from './management/Management';
import Merge from './merge/Merge';
import Upload from './upload/Upload';
import Detail from './detail/Detail';
import Register from './register/Register';

const Customer: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 고객 관리 */}
      <Route key={key} path={'/management'} element={<Management />} />
      {/* 고객 상세 */}
      <Route key={key} path={'/management/:id'} element={<Detail />} />
      {/* 중복고객병합 */}
      <Route key={key} path={'/merge'} element={<Merge />} />
      {/* 고객자료 업로드 */}
      <Route key={key} path={'/upload'} element={<Upload />} />

      {/* 고객 등록 */}
      <Route key={key} path={'/register'} element={<Register />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Customer;
