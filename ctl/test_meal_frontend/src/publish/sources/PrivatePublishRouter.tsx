import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import DailyReportPublish1 from './daily-report/DailyReportPublish1';
import DailyReportPublish2 from './daily-report/DailyReportPublish2';
import ShipDocUploadPublish from './shipdoc/ShipDocUploadPublish';
import ShipDocListPublish from './shipdoc/ShipDocListPublish';
import RemarksListPublish from './remarks/RemarksListPublish';
import DecisionLogDetailPublish from './remarks/DecisionLogDetailPublish';
import InstructionsDetailPublish from './remarks/InstructionsDetailPublish';
import InstructionsModifyPublish from './remarks/InstructionsModifyPublish';
import InstructionsRegisterPublish from './remarks/InstructionsRegisterPublish';
import RemarksModalPublish from './remarks/modal/RemarksModalPublish';
import WorkProgressListPublish from './work-progress/WorkProgressListPublish';
import WorkProgressDetailPublish from './work-progress/WorkProgressDetailPublish';
import ApprovalPublish from './approval/ApprovalPublish';
import UserManagePublish1 from './user-management/UserManagePublish1';
import UserManagePublish2 from './user-management/UserManagePublish2';
import UserManageModalPublish1 from './user-management/modal/UserManageModalPublish1';
import UserManageModalPublish2 from './user-management/modal/UserManageModalPublish2';
import CommonRulesListPublish from './common-rules/CommonRulesListPublish';
import RuleRegisterPublish from './common-rules/RuleRegisterPublish';
import RuleDetailPublish from './common-rules/RuleDetailPublish';
import RuleModifyPublish from './common-rules/RuleModifyPublish';
import VendorsModalPublish1 from './vendors/modal/VendorsModalPublish1';
import VendorsModalPublish2 from './vendors/modal/VendorsModalPublish2';
import VendorsListPublish from './vendors/VendorsListPublish';
import VendorsRegisterPublish from './vendors/VendorsRegisterPublish';
import VendorsDetailPublish from './vendors/VendorsDetailPublish';
import VendorsModifyPublish from './vendors/VendorsModifyPublish';
import TermsPublish from './terms/TermsPublish';
import MainPublish from './main/MainPublish';

const PrivatePublishRouter: React.FC = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 메인페이지 */}
      <Route key={key} path={'/main'} element={<MainPublish />} />

      {/* 데일리 리포트 */}
      <Route
        key={key}
        path={'/dailyreport1'}
        element={<DailyReportPublish1 />}
      />
      <Route
        key={key}
        path={'/dailyreport2'}
        element={<DailyReportPublish2 />}
      />

      {/* 선적서류 관리 */}
      <Route
        key={key}
        path={'/shipdoc_upload'}
        element={<ShipDocUploadPublish />}
      />
      <Route
        key={key}
        path={'/shipdoc_list'}
        element={<ShipDocListPublish />}
      />

      {/* 특이사항 */}
      <Route
        key={key}
        path={'/remarks_list'}
        element={<RemarksListPublish />}
      />
      <Route
        key={key}
        path={'/decisionlog_detail'}
        element={<DecisionLogDetailPublish />}
      />
      <Route
        key={key}
        path={'/instructions_detail'}
        element={<InstructionsDetailPublish />}
      />
      <Route
        key={key}
        path={'/instructions_modify'}
        element={<InstructionsModifyPublish />}
      />
      <Route
        key={key}
        path={'/instructions_register'}
        element={<InstructionsRegisterPublish />}
      />
      <Route
        key={key}
        path={'/remarks_modal'}
        element={<RemarksModalPublish />}
      />

      {/* 업무 진행 현황 */}
      <Route
        key={key}
        path={'/workprogress_list'}
        element={<WorkProgressListPublish />}
      />
      <Route
        key={key}
        path={'/workprogress_detail'}
        element={<WorkProgressDetailPublish />}
      />

      {/* 승인 처리 */}
      <Route key={key} path={'/approval'} element={<ApprovalPublish />} />

      {/* --- 통합관리자용 페이지 ~업체 관리 --- */}
      {/* 사용자 관리 */}
      <Route
        key={key}
        path={'/user_management1'}
        element={<UserManagePublish1 />}
      />
      <Route
        key={key}
        path={'/user_management2'}
        element={<UserManagePublish2 />}
      />
      <Route
        key={key}
        path={'/user_management_modal1'}
        element={<UserManageModalPublish1 />}
      />
      <Route
        key={key}
        path={'/user_management_modal2'}
        element={<UserManageModalPublish2 />}
      />

      {/* 공통 룰 관리 */}
      <Route
        key={key}
        path={'commonrules_list'}
        element={<CommonRulesListPublish />}
      />
      <Route
        key={key}
        path={'rule_register'}
        element={<RuleRegisterPublish />}
      />
      <Route key={key} path={'rule_modify'} element={<RuleModifyPublish />} />
      <Route key={key} path={'rule_detail'} element={<RuleDetailPublish />} />

      {/* 업체 관리 */}
      <Route key={key} path={'vendors_list'} element={<VendorsListPublish />} />
      <Route
        key={key}
        path={'vendors_register'}
        element={<VendorsRegisterPublish />}
      />
      <Route
        key={key}
        path={'vendors_detail'}
        element={<VendorsDetailPublish />}
      />
      <Route
        key={key}
        path={'vendors_modify'}
        element={<VendorsModifyPublish />}
      />
      <Route
        key={key}
        path={'vendors_modal1'}
        element={<VendorsModalPublish1 />}
      />
      <Route
        key={key}
        path={'vendors_modal2'}
        element={<VendorsModalPublish2 />}
      />

      {/* 개인정보 처리방침 */}
      <Route key={key} path={'terms'} element={<TermsPublish />} />
    </Routes>
  );
};

export default PrivatePublishRouter;
