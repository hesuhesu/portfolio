/**
 * @file 승인 관리 라우트 그룹
 * @description 승인 처리 · 승인 로그 소메뉴 분기
 * @see shipping-document-management/ShippingDocumentManagement.tsx
 */
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import ApprovalProcessing from './approval-processing/ApprovalProcessing';
import ApprovalLog from './approval-log/ApprovalLog';

const ApprovalManagement = () => {
  const { key } = useLocation();

  return (
    <Routes>
      <Route
        key={key}
        path='/approval-processing/*'
        element={<ApprovalProcessing />}
      />
      <Route key={key} path='/approval-log/*' element={<ApprovalLog />} />
      <Route
        key={key}
        path='*'
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default ApprovalManagement;
