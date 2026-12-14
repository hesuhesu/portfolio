import React from 'react';
import { useOnlineUsers, useUserOnlineStatus } from '../hooks/member/useOnlineUsers';
import { useHeartbeat } from '../hooks/member/useHeartbeat';

// 온라인 사용자 목록 표시 컴포넌트
export const OnlineUsersDisplay: React.FC = () => {
  const { data: onlineUsers, isLoading } = useOnlineUsers();
  
  // 현재 사용자의 하트비트 시작
  useHeartbeat();

  if (isLoading) {
    return <div>로딩 중...</div>;
  }

  return (
    <div className="online-users-display">
      <h3>온라인 사용자 ({onlineUsers?.length || 0}명)</h3>
      <div className="online-users-list">
        {onlineUsers?.map((user) => (
          <div key={user.memberOid} className="online-user-item">
            <span className="online-indicator">🟢</span>
            <span>사용자 {user.memberOid}</span>
            {user.currentPage && (
              <span className="current-page">({user.currentPage})</span>
            )}
            <span className="last-active">
              {new Date(user.lastActiveTime).toLocaleTimeString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// 특정 사용자의 온라인 상태 표시 컴포넌트
export const UserOnlineStatus: React.FC<{ memberOid: number }> = ({ memberOid }) => {
  const { data: isOnline, isLoading } = useUserOnlineStatus(memberOid);

  if (isLoading) {
    return <span>확인 중...</span>;
  }

  return (
    <span className={`online-status ${isOnline ? 'online' : 'offline'}`}>
      {isOnline ? '🟢 온라인' : '⚫ 오프라인'}
    </span>
  );
};