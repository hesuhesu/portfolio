import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import AccountManagePublish from './account-management/AccountManagePublish';
import CompanyManagePublish1 from './company-management/CompanyManagePublish1';
import CompanyManagePublish2 from './company-management/CompanyManagePublish2';
import ContactPublish1 from './contact/ContactPublish1';
import ContactPublish2 from './contact/ContactPublish2';
import DashboardPublishLv1 from './dashboard/DashboardPublishLv1';
import DashboardPublishLv2 from './dashboard/DashboardPublishLv2';
import DashboardPublishLv3 from './dashboard/DashboardPublishLv3';
import MaterialRegisterPublish from './material-register/MaterialRegisterPublish';
import MaterialRegisterModalPublish from './material-register/modal/MaterialRegisterModalPublish';
import MaterialRequestPublish from './material-request/MaterialRequestPublish';
import MaterialRequestModalPublish1 from './material-request/modal/MaterialRequestModalPublish1';
import MaterialRequestModalPublish2 from './material-request/modal/MaterialRequestModalPublish2';
import MaterialRequestModalPublish3 from './material-request/modal/MaterialRequestModalPublish3';
import MaterialRequestModalPublish4 from './material-request/modal/MaterialRequestModalPublish4';
import MypagePublish from './mypage/MypagePublish';
import MypageModalPublish from './mypage/modal/MypageModalPublish';
import PurchaseRequestPublish from './purchase-request/PurchaseRequestPublish';
import PurchaseRequestModalPublish from './purchase-request/modal/PurchaseRequestModalPublish';
import PurchaseRequestModalPublish2 from './purchase-request/modal/PurchaseRequestModalPublish2';
import PurchaseRequestModalPublish3 from './purchase-request/modal/PurchaseRequestModalPublish3';
import PurchaseRequestModalPublish4 from './purchase-request/modal/PurchaseRequestModalPublish4';
import SearchManagePublish from './search-management/SearchManagePublish';
import WorksiteManagePublish1 from './worksite-management/WorksiteManagePublish1';
import WorksiteManagePublish2 from './worksite-management/WorksiteManagePublish2';
import WorksiteManageModalPublish from './worksite-management/modal/WorksiteManageModalPublish';

const PrivatePublishRouter: React.FC = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 마이페이지 */}
      <Route key={key} path={'/mypage'} element={<MypagePublish />} />
      <Route
        key={key}
        path={'/mypage_modal'}
        element={<MypageModalPublish />}
      />
      {/* 자재요청 */}
      <Route
        key={key}
        path={'/material_request'}
        element={<MaterialRequestPublish />}
      />
      <Route
        key={key}
        path={'/material_request_modal1'}
        element={<MaterialRequestModalPublish1 />}
      />
      <Route
        key={key}
        path={'/material_request_modal2'}
        element={<MaterialRequestModalPublish2 />}
      />
      <Route
        key={key}
        path={'/material_request_modal3'}
        element={<MaterialRequestModalPublish3 />}
      />
      <Route
        key={key}
        path={'/material_request_modal4'}
        element={<MaterialRequestModalPublish4 />}
      />
      {/* 자재등록 */}
      <Route
        key={key}
        path={'/material_register'}
        element={<MaterialRegisterPublish />}
      />
      <Route
        key={key}
        path={'/material_register_modal'}
        element={<MaterialRegisterModalPublish />}
      />
      {/* 구매요청 */}
      <Route
        key={key}
        path={'/purchase_request'}
        element={<PurchaseRequestPublish />}
      />
      <Route
        key={key}
        path={'/purchase_request_modal'}
        element={<PurchaseRequestModalPublish />}
      />
      <Route
        key={key}
        path={'/purchase_request_modal2'}
        element={<PurchaseRequestModalPublish2 />}
      />
      <Route
        key={key}
        path={'/purchase_request_modal3'}
        element={<PurchaseRequestModalPublish3 />}
      />
      <Route
        key={key}
        path={'/purchase_request_modal4'}
        element={<PurchaseRequestModalPublish4 />}
      />
      {/* 계정관리 - 시스템관리자 계정승인 */}
      <Route
        key={key}
        path={'/account_management'}
        element={<AccountManagePublish />}
      />
      {/* 회사관리 */}
      <Route
        key={key}
        path={'/company_management1'}
        element={<CompanyManagePublish1 />}
      />
      <Route
        key={key}
        path={'/company_management2'}
        element={<CompanyManagePublish2 />}
      />
      {/* 현장관리 */}
      <Route
        key={key}
        path={'/worksite_management1'}
        element={<WorksiteManagePublish1 />}
      />
      <Route
        key={key}
        path={'/worksite_management2'}
        element={<WorksiteManagePublish2 />}
      />
      <Route
        key={key}
        path={'/worksite_management_modal'}
        element={<WorksiteManageModalPublish />}
      />
      {/* 문의하기 */}
      <Route key={key} path={'/contact_list'} element={<ContactPublish1 />} />
      <Route key={key} path={'/contact_detail'} element={<ContactPublish2 />} />

      {/* 검색관리 */}
      <Route
        key={key}
        path={'/search_management'}
        element={<SearchManagePublish />}
      />

      {/* 대시보드 */}
      <Route
        key={key}
        path={'/dashboard_lv1'}
        element={<DashboardPublishLv1 />}
      />
      <Route
        key={key}
        path={'/dashboard_lv2'}
        element={<DashboardPublishLv2 />}
      />
      <Route
        key={key}
        path={'/dashboard_lv3'}
        element={<DashboardPublishLv3 />}
      />
    </Routes>
  );
};

export default PrivatePublishRouter;
