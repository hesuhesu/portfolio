import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Announcement from './announcement/Announcement';
import Survey from './survey/Survey';
import Library from './library/Library';
import QnA from './qna/QnA';

const Board: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 공지 사항 * */}
      <Route key={key} path={'/announcement/*'} element={<Announcement />} />

      {/* 설문 조사 * */}
      <Route key={key} path={'/survey/*'} element={<Survey />} />

      {/* 자료실 * */}
      <Route key={key} path={'/library/*'} element={<Library />} />

      {/* 1대 1 문의 * */}
      <Route key={key} path={'/qna/*'} element={<QnA />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Board;
