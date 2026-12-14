import { Route, Routes, useLocation } from 'react-router-dom';
import MoContactPublish1 from './mobile/mo-contact/MoContactPublish1';
import MoContactPublish2 from './mobile/mo-contact/MoContactPublish2';
import MoMaterialRequestPublish from './mobile/mo-material-request/MoMaterialRequestPublish';
import MoMaterialReqModalPublish1 from './mobile/mo-material-request/modal/MoMaterialReqModalPublish1';
import MoMaterialReqModalPublish2 from './mobile/mo-material-request/modal/MoMaterialReqModalPublish2';
import MoMaterialReqModalPublish3 from './mobile/mo-material-request/modal/MoMaterialReqModalPublish3';
import MoMaterialReqModalPublish4 from './mobile/mo-material-request/modal/MoMaterialReqModalPublish4';
import MoMaterialReqModalPublish5 from './mobile/mo-material-request/modal/MoMaterialReqModalPublish5';
import MobileMypagePublish from './mobile/mo-mypage/MobileMypagePublish';
import MoMypageModalPublish from './mobile/mo-mypage/modal/MoMypageModalPublish';
import MoPurchaseRequestPublish from './mobile/mo-purchase-request/MoPurchaseRequestPublish';
import MoPurchaseReqModalPublish1 from './mobile/mo-purchase-request/modal/MoPurchaseReqModalPublish1';
import MoPurchaseReqModalPublish2 from './mobile/mo-purchase-request/modal/MoPurchaseReqModalPublish2';
import MoPurchaseReqModalPublish3 from './mobile/mo-purchase-request/modal/MoPurchaseReqModalPublish3';
import MoPurchaseReqModalPublish4 from './mobile/mo-purchase-request/modal/MoPurchaseReqModalPublish4';
import MoPurchaseReqModalPublish5 from './mobile/mo-purchase-request/modal/MoPurchaseReqModalPublish5';
import MoWorksiteManagePublish1 from './mobile/mo-worksite-manage/MoWorksiteManagePublish1';
import MoWorksiteManagePublish2 from './mobile/mo-worksite-manage/MoWorksiteManagePublish2';
import MoWorksiteManageModalPublish from './mobile/mo-worksite-manage/modal/MoWorksiteManageModalPublish';

const MobilePrivatePublishRouter = () => {
  const { key } = useLocation();
  return (
    <Routes>
      {/* 모바일 반응형 웹 - 구조상 private는 따로 퍼블, login 페이지는 기존 웹에서
      768 이하일 경우 반응형 처리됩니다. // 그 외 페이지는 뷰포트 1024 이하일 경우 모바일 페이지로 전환되게 */}
      {/* 모바일 마이페이지 - 모달 web과 동일 */}
      <Route key={key} path={'/mypage'} element={<MobileMypagePublish />} />
      <Route
        key={key}
        path={'/mypage_modal'}
        element={<MoMypageModalPublish />}
      />
      {/* 모바일 자재요청 */}
      <Route
        key={key}
        path={'/material_request'}
        element={<MoMaterialRequestPublish />}
      />
      <Route
        key={key}
        path={'/material_request_modal1'}
        element={<MoMaterialReqModalPublish1 />}
      />
      <Route
        key={key}
        path={'/material_request_modal2'}
        element={<MoMaterialReqModalPublish2 />}
      />
      <Route
        key={key}
        path={'/material_request_modal3'}
        element={<MoMaterialReqModalPublish3 />}
      />
      <Route
        key={key}
        path={'/material_request_modal4'}
        element={<MoMaterialReqModalPublish4 />}
      />
      <Route
        key={key}
        path={'/material_request_modal5'}
        element={<MoMaterialReqModalPublish5 />}
      />
      {/* 모바일 구매요청 - 자재요청과 똑같음, 문구만 좀 다름 */}
      <Route
        key={key}
        path={'/purchase_request'}
        element={<MoPurchaseRequestPublish />}
      />
      <Route
        key={key}
        path={'/purchase_request_modal1'}
        element={<MoPurchaseReqModalPublish1 />}
      />
      <Route
        key={key}
        path={'/purchase_request_modal2'}
        element={<MoPurchaseReqModalPublish2 />}
      />
      <Route
        key={key}
        path={'/purchase_request_modal3'}
        element={<MoPurchaseReqModalPublish3 />}
      />
      <Route
        key={key}
        path={'/purchase_request_modal4'}
        element={<MoPurchaseReqModalPublish4 />}
      />
      <Route
        key={key}
        path={'/purchase_request_modal5'}
        element={<MoPurchaseReqModalPublish5 />}
      />

      {/* 모바일 현장관리 */}
      <Route
        key={key}
        path={'/worksite_manage1'}
        element={<MoWorksiteManagePublish1 />}
      />
      <Route
        key={key}
        path={'/worksite_manage2'}
        element={<MoWorksiteManagePublish2 />}
      />
      <Route
        key={key}
        path={'/worksite_manage_modal'}
        element={<MoWorksiteManageModalPublish />}
      />
      {/* 모바일 문의하기 */}
      <Route key={key} path={'/contact1'} element={<MoContactPublish1 />} />
      <Route key={key} path={'/contact2'} element={<MoContactPublish2 />} />
    </Routes>
  );
};

export default MobilePrivatePublishRouter;
