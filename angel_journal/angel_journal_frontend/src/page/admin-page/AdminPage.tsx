import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Tab1 from './tab1/AdminPageTab1';
import Tab2 from './tab2/AdminPageTab2';
import Tab3 from './tab3/AdminPageTab3';
import Tab4 from './tab4/AdminPageTab4';
import Tab5 from './tab5/AdminPageTab5';
import Tab6 from './tab6/AdminPageTab6';
import Tab7 from './tab7/AdminPageTab7';
import Tab8 from './tab8/AdminPageTab8';
import Tab9 from './tab9/AdminPageTab9';
import Tab10 from './tab10/AdminPageTab10';
import Tab11 from './tab11/AdminPageTab11';
import Tab12 from './tab12/AdminPageTab12';

const AdminPage: React.FC = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** 지역별 보건 이용현황  */}
      <Route key={key} path={'/tab-1'} element={<Tab1 />} />

      {/** 전국 약품별 이용현황*/}
      <Route key={key} path={'/tab-2'} element={<Tab2 />} />

      {/** 다빈도 약품 사용현황 */}
      <Route key={key} path={'/tab-3'} element={<Tab3 />} />

      {/** 접속자 집계(ID별) */}
      <Route key={key} path={'/tab-4'} element={<Tab4 />} />

      {/** 기간별 병명 누적집계 */}
      <Route key={key} path={'/tab-5'} element={<Tab5 />} />

      {/** 기간별 처치 누적집계 */}
      <Route key={key} path={'/tab-6'} element={<Tab6 />} />

      {/** 회원정보 관리 */}
      <Route key={key} path={'/tab-7'} element={<Tab7 />} />

      {/** 배너 관리 */}
      <Route key={key} path={'/tab-8'} element={<Tab8 />} />

      {/** 말풍선 관리 */}
      <Route key={key} path={'/tab-9'} element={<Tab9 />} />

      {/** 의약품 등록 요청 관리 */}
      <Route key={key} path={'/tab-10'} element={<Tab10 />} />

      {/** 학교 관리 */}
      <Route key={key} path={'/tab-11'} element={<Tab11 />} />

      {/** 대기/승인 학교 관리 */}
      <Route key={key} path={'/tab-12'} element={<Tab12 />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default AdminPage;
