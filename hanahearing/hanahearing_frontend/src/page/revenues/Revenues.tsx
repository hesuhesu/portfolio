import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import RevenuesManagement from './management/RevenuesManagement';
import SalesRevenue from './sales_revenue/SalesRevenue';

export default function Revenues() {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 매출입 현황 */}
      <Route key={key} path={'/sales_revenue/*'} element={<SalesRevenue />} />

      {/* 매입관리 */}
      <Route key={key} path={'/management'} element={<RevenuesManagement />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
}
