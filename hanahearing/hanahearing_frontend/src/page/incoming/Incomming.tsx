import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Management from './management/Management';
import Detail from './detail/Detail';
import Modify from './modify/Modify';
import Register from './register/Register';
import RegisterHQ from './register/RegisterHQ';
import Search from './search/Search';
import DetailHQ from './detail_hq/DetailHQ';

const Incoming: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 가맹점 * */}
      {/* 입고 관리 * */}
      <Route key={key} path={'/management'} element={<Management />} />
      {/* 입고 상세 * */}
      <Route key={key} path={'/detail/:id'} element={<Detail />} />
      {/* 입고 수정 * */}
      <Route key={key} path={'/modify/:id'} element={<Modify />} />
      {/* 입고 등록 * */}
      <Route key={key} path={'/register'} element={<Register />} />
      {/* 본부 입고 등록 * */}
      <Route key={key} path={'/register_hq'} element={<RegisterHQ />} />

      {/* 본부 * */}
      {/* 입고 조회 * */}
      <Route key={key} path={'/search'} element={<Search />} />
      {/* 입고 상세(본부) * */}
      <Route key={key} path={'/detail_hq/:id'} element={<DetailHQ />} />
      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Incoming;
