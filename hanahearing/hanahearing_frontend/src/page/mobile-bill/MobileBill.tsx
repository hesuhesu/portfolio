import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import BillInsurance from './management/BillInsurance';
import BillSearchInvoice from './search/invoice/BillSearchInvoice';
import BillSearchSpec from './search/spec/BillSearchSpec';

const MobileBill: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 청구서/명세서 조회 - 청구서 */}
      <Route
        key={key}
        path={'/search/invoice'}
        element={<BillSearchInvoice />}
      />

      {/* 청구서/명세서 조회 - 명세서 */}
      <Route key={key} path={'/search/spec'} element={<BillSearchSpec />} />

      {/* 건강보험 급여관리 */}
      <Route key={key} path={'/insurance'} element={<BillInsurance />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default MobileBill;
