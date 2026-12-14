import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import LoginPublish1 from './login/LoginPublish1';
import LoginPublish2 from './login/LoginPublish2';
import OtpLoginPublish1 from './login/OtpLoginPublish1';
import TermsPublish from './login/TermsPublish';
import HomePublish1 from './home/HomePublish1';
import ListenRecPublish1 from './listening-record/ListenRecPublish1';
import ListenRecPublish2 from './listening-record/ListenRecPublish2';
import ListenRecPublish3 from './listening-record/ListenRecPublish3';
import ListenRecPublish4 from './listening-record/ListenRecPublish4';
import ListenRecPublish5 from './listening-record/ListenRecPublish5';
import ListenRecPublish6 from './listening-record/ListenRecPublish6';
import HomePublish2 from './home/HomePublish2';
import SummaryModalPublish from './home/modal/SummaryModalPublish';
import ToastPublish from './login/toast/ToastPublish';
import PointPublish from './point/PointPublish';
import ListenRecPublish7 from './listening-record/ListenRecPublish7';
import PointExchangeModalPublish from './point/modal/PointExchangeModalPublish';
import CouponExchangeModalPublish from './point/modal/CouponExchangeModalPublish';
import CouponDetailModalPublish from './point/modal/CouponDetailModalPublish';
import MyCarePublish1 from './mycare/MyCarePublish1';
import MyCareDocModalPublish from './mycare/modal/MyCareDocModalPublish';
import MyCarePublish2 from './mycare/MyCarePublish2';
import MyHearingPublish from './myhearing/MyHearingPublish';
import ClaimManagePublish from './myhearing/ClaimManagePublish';

const PrivatePublishRouter: React.FC = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 로그인 전 */}
      <Route key={key} path={'/before_login1'} element={<LoginPublish1 />} />
      <Route key={key} path={'/before_login2'} element={<LoginPublish2 />} />
      <Route key={key} path={'/OTP_login1'} element={<OtpLoginPublish1 />} />
      <Route key={key} path={'/terms'} element={<TermsPublish />} />
      <Route key={key} path={'/toast'} element={<ToastPublish />} />

      {/* 홈 */}
      <Route key={key} path={'/home1'} element={<HomePublish1 />} />
      <Route key={key} path={'/home2'} element={<HomePublish2 />} />
      <Route
        key={key}
        path={'/summary_modal'}
        element={<SummaryModalPublish />}
      />

      {/* 청취 기록 */}
      <Route
        key={key}
        path={'/listening_record1'}
        element={<ListenRecPublish1 />}
      />
      <Route
        key={key}
        path={'/listening_record2'}
        element={<ListenRecPublish2 />}
      />
      <Route
        key={key}
        path={'/listening_record3'}
        element={<ListenRecPublish3 />}
      />
      <Route
        key={key}
        path={'/listening_record4'}
        element={<ListenRecPublish4 />}
      />
      <Route
        key={key}
        path={'/listening_record5'}
        element={<ListenRecPublish5 />}
      />
      <Route
        key={key}
        path={'/listening_record6'}
        element={<ListenRecPublish6 />}
      />
      <Route
        key={key}
        path={'/listening_record7'}
        element={<ListenRecPublish7 />}
      />

      {/* 포인트 */}
      <Route key={key} path={'/point'} element={<PointPublish />} />
      <Route
        key={key}
        path={'/point_exchange_modal'}
        element={<PointExchangeModalPublish />}
      />
      <Route
        key={key}
        path={'/coupon_exchange_modal'}
        element={<CouponExchangeModalPublish />}
      />
      <Route
        key={key}
        path={'/coupon_detail_modal'}
        element={<CouponDetailModalPublish />}
      />

      {/* 내 케어 */}
      <Route key={key} path={'/mycare_document'} element={<MyCarePublish1 />} />
      <Route key={key} path={'/mycare_journey'} element={<MyCarePublish2 />} />
      <Route
        key={key}
        path={'/mycare_document_modal'}
        element={<MyCareDocModalPublish />}
      />

      {/* 내 청력/보청기  */}
      <Route key={key} path={'/myhearing'} element={<MyHearingPublish />} />
      <Route key={key} path={'/claim'} element={<ClaimManagePublish />} />
    </Routes>
  );
};

export default PrivatePublishRouter;
