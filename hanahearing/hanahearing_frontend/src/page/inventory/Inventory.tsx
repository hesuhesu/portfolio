import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import InventoryManagementList from './management/InventoryManagementList';

/** 재고관리 도메인 라우트 */
export default function Inventory() {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      <Route
        key={key}
        path={'/management'}
        element={<InventoryManagementList />}
      />
      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
}
