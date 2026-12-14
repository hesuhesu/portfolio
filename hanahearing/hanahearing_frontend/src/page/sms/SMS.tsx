import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import React from 'react';
import Management from './management/Management';
import Detail from './detail/Detail';
import KakaoManagement from './kakao/KakaoManagement';

const SMS: React.FC = () => {
  const URL = process.env.REACT_APP_URL_PATH ?? '';
  const { key } = useLocation();

  return (
    <Routes>
      {/** 예약 발송 관리 */}
      <Route key={key} path={'/management'} element={<Management />} />

      {/** 저장 문구 관리 */}
      <Route key={key} path={'/detail'} element={<Detail />} />

      {/** 카카오 메시지 관리 (알림톡/브랜드 메시지 탭 통합) */}
      <Route key={key} path={'/kakao'} element={<KakaoManagement />} />

      {/** 기존 경로 호환성 리다이렉트 */}
      <Route
        key={key}
        path={'/kakao-match'}
        element={<Navigate to={`${URL}/sms/kakao?tab=alim`} replace />}
      />
      <Route
        key={key}
        path={'/brand-template'}
        element={<Navigate to={`${URL}/sms/kakao?tab=brand`} replace />}
      />

      <Route
        key={key}
        path={'*'}
        element={<Navigate to={`${URL}/not_found`} />}
      />
    </Routes>
  );
};

export default SMS;
