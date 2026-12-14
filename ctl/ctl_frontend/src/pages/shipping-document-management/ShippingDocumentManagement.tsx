import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import ShippingDocumentUpload from './shipping-document-upload/ShippingDocumentUpload';
import ShippingDocumentHistory from './shipping-document-history/ShippingDocumentHistory';
import DeclarationUpload from './declaration-upload/DeclarationUpload';
import SebonFileUpload from './sebon-file-upload/SebonFileUpload';

const ShippingDocumentManagement = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 선적서류 관리 - 선적서류 업로드(OCR) */}
      <Route
        key={key}
        path={'/shipping-document-upload'}
        element={<ShippingDocumentUpload />}
      />

      {/* 선적서류 관리 - 선적서류 내역 */}
      <Route
        key={key}
        path={'/shipping-document-history'}
        element={<ShippingDocumentHistory />}
      />

      {/* 선적서류 관리 - 신고서 업로드 */}
      <Route
        key={key}
        path={'/declaration-upload'}
        element={<DeclarationUpload />}
      />

      {/* 선적서류 관리 - 세번 파일 업로드 */}
      <Route
        key={key}
        path={'/sebon-file-upload'}
        element={<SebonFileUpload />}
      />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default ShippingDocumentManagement;
