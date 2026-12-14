import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import ProductBulkUpdateCreate from './bulkUpdate/create/ProductBulkUpdateCreate';
import ProductBulkUpdateDetail from './bulkUpdate/detail/ProductBulkUpdateDetail';
import ProductBulkUpdateEdit from './bulkUpdate/edit/ProductBulkUpdateEdit';
import ProductBulkUpdateList from './bulkUpdate/list/ProductBulkUpdateList';
import ProductCategory from './category/ProductCategory';
import ProductManagementCreate from './management/create/ProductManagementCreate';
import ProductManagementDetail from './management/detail/ProductManagementDetail';
import ProductManagementList from './management/list/ProductManagementList';

export default function Product() {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/* 일괄적용 (본부) — create/edit는 :id 보다 먼저 */}
      <Route
        key={key}
        path={'/bulk-update'}
        element={<ProductBulkUpdateList />}
      />
      <Route
        key={key}
        path={'/bulk-update/create'}
        element={<ProductBulkUpdateCreate />}
      />
      <Route
        key={key}
        path={'/bulk-update/:id/edit'}
        element={<ProductBulkUpdateEdit />}
      />
      <Route
        key={key}
        path={'/bulk-update/:id'}
        element={<ProductBulkUpdateDetail />}
      />

      {/* 상품 관리 */}
      <Route
        key={key}
        path={'/management'}
        element={<ProductManagementList />}
      />

      {/* 상품 상세 */}
      <Route
        key={key}
        path={'/management/:id'}
        element={<ProductManagementDetail />}
      />

      {/* 상품 등록 */}
      <Route
        key={key}
        path={'/management/create'}
        element={<ProductManagementCreate />}
      />

      {/* 상품 분류 */}
      <Route key={key} path={'/category'} element={<ProductCategory />} />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
}
