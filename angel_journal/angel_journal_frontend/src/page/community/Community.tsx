import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Tab1 from './tab1/CommunityTab1';
import Tab1Detail from './tab1-detail/CommunityTab1Detail';
import Tab1Register from './tab1-register/CommunityTab1Register';
import Tab2 from './tab2/CommunityTab2';
import Tab2Detail from './tab2-detail/CommunityTab2Detail';
import Tab2Register from './tab2-register/CommunityTab2Register';

const Community: React.FC = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** 공지사항  */}
      <Route key={key} path={'/tab-1'} element={<Tab1 />} />

      {/** 공지사항 상세보기 */}
      <Route key={key} path={'/tab-1/detail/:id'} element={<Tab1Detail />} />

      {/** 공지사항 등록하기 */}
      <Route key={key} path={'/tab-1/register'} element={<Tab1Register />} />

      {/** Q&A */}
      <Route key={key} path={'/tab-2'} element={<Tab2 />} />

      {/** Q&A 상세보기 */}
      <Route key={key} path={'/tab-2/detail/:id'} element={<Tab2Detail />} />

      {/** Q&A 등록하기 */}
      <Route key={key} path={'/tab-2/register'} element={<Tab2Register />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Community;
