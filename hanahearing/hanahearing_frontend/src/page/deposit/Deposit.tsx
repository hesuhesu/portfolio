import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import DepositSearch from './franchise/deposit_search/DepositSearch';
import PostDepositSearch from './franchise/post_deposit_search/PostDepositSearch';
import DepositSearchHQ from './hq/deposit_search/DepositSearchHQ';
import PostDepositSearchHQ from './hq/post_deposit_search/PostDepositSearchHQ';
import Cancel from './franchise/cancel/Cancel';
import Success from './franchise/success/Success';

const Deposit: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 가맹점 * */}
      {/* 예치금 조회 * */}
      <Route key={key} path={'/deposit_search'} element={<DepositSearch />} />
      {/* 후입금 조회 * */}
      <Route
        key={key}
        path={'/post_deposit_search'}
        element={<PostDepositSearch />}
      />
      {/* 후입금 PG 납부 취소* */}
      <Route key={key} path={'/cancel'} element={<Cancel />} />
      {/* 후입금 PG 납부 성공* */}
      <Route key={key} path={'/success'} element={<Success />} />

      {/* 본부 * */}
      {/* 예치금 조회 * */}
      <Route
        key={key}
        path={'/deposit_search_hq'}
        element={<DepositSearchHQ />}
      />
      {/* 후입금 조회 * */}
      <Route
        key={key}
        path={'/post_deposit_search_hq'}
        element={<PostDepositSearchHQ />}
      />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default Deposit;
