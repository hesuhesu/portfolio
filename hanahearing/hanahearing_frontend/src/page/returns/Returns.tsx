import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import ReturnsCreate from './create/ReturnsCreate';
import ReturnsDetail from './detail/ReturnsDetail';
import ReturnsList from './list/ReturnsList';

export default function Returns() {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 반품 관리 */}
      <Route key={key} path={'/management'} element={<ReturnsList />} />

      {/* 반품 상세 */}
      <Route key={key} path={'/management/:id'} element={<ReturnsDetail />} />

      {/* 반품 등록 */}
      <Route key={key} path={'/create'} element={<ReturnsCreate />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
}
