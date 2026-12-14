import React, { useEffect } from 'react';
import { useHeartbeat } from '../hooks/member/useHeartbeat';

export const HeartbeatProvider: React.FC = () => {
  // 로그인 상태 확인
  const isLoggedIn = !!localStorage.getItem('accessToken');

  // 로그인된 경우에만 하트비트 시작
  useHeartbeat(isLoggedIn ? 3000 : 0); // 3초마다, 로그아웃 시 0으로 설정하여 비활성화

  useEffect(() => {
    // console.log('🔐 HeartbeatProvider mounted, isLoggedIn:', isLoggedIn);
  }, [isLoggedIn]);

  return null; // UI를 렌더링하지 않음
};
