import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Tab1 from './tab1/SearchTotalTab1';
import Tab2 from './tab2/SearchTotalTab2';
import Tab3 from './tab3/SearchTotalTab3';
import Tab4 from './tab4/SearchTotalTab4';
import Tab5 from './tab5/SearchTotalTab5';
import Tab6 from './tab6/SearchTotalTab6';
import Tab7 from './tab7/SearchTotalTab7';

const SearchTotal: React.FC = () => {
  const URL = import.meta.env.VITE_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** 전체 계통 집계  */}
      <Route key={key} path={'/tab-1'} element={<Tab1 />} />

      {/** 학년도, 반, 월 집계 */}
      <Route key={key} path={'/tab-2'} element={<Tab2 />} />

      {/** 학생 병원이송 집계 */}
      <Route key={key} path={'/tab-3'} element={<Tab3 />} />

      {/** 학생 건강상담 집계 */}
      <Route key={key} path={'/tab-4'} element={<Tab4 />} />

      {/** 질환(병명)별 집계 */}
      <Route key={key} path={'/tab-5'} element={<Tab5 />} />

      {/** 행사검색 */}
      <Route key={key} path={'/tab-6'} element={<Tab6 />} />

      {/** 대기자 전체 명단 */}
      <Route key={key} path={'/tab-7'} element={<Tab7 />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default SearchTotal;
