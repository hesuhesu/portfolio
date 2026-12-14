/**
 * @file PrivateLayout 상단 헤더
 * @description useHeaderMenu 브레드크럼 + 알림(SSE·API) 영역
 * @see hooks/useHeaderMenu.ts
 * @see hooks/useHeaderNotifications.ts
 */
import { useEffect, useRef, useState } from 'react';
import { useHeaderMenu } from '../../hooks/useHeaderMenu';
import { formatDisplayCount } from '../../utils/format';
import HeaderAlarmPanel from './features/HeaderAlarmPanel';
import { useHeaderNotifications } from './hooks/useHeaderNotifications';

const Header = () => {
  const headerMenu = useHeaderMenu();
  const {
    items,
    unreadCount,
    isCountReady,
    isFetched,
    markAsRead,
    confirmDeleteNotification,
    isReadPending,
    isDeletePending,
  } = useHeaderNotifications();

  const [isAlarmOpen, setIsAlarmOpen] = useState(false);
  const alarmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isAlarmOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;

      // 삭제 확인 등 전역 모달 클릭은 알림 패널 유지 (modal_wrap은 alarmRef 밖에 렌더됨)
      if (target instanceof Element && target.closest('.modal_wrap')) {
        return;
      }

      if (alarmRef.current && !alarmRef.current.contains(target)) {
        setIsAlarmOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isAlarmOpen]);

  const displayUnreadCount = formatDisplayCount(unreadCount, isCountReady);
  const showAlarmCount = isCountReady && unreadCount > 0;

  return (
    <header className='header'>
      <div className='header_contents_wrap web'>
        <article className='left flex_row_center'>
          <div className='local_nav'>
            {headerMenu.menu1 ? (
              <span className='menu1'>{headerMenu.menu1}</span>
            ) : null}
            {headerMenu.menu2 ? (
              <span
                className={`menu2 ${headerMenu.menu3 ? 'color-808593' : ''}`}
              >
                {headerMenu.menu2}
              </span>
            ) : null}
            {headerMenu.menu3 ? (
              <span
                className={`menu3 ${headerMenu.menu4 ? 'color-808593' : ''}`}
              >
                {headerMenu.menu3}
              </span>
            ) : null}
            {headerMenu.menu4 ? (
              <span className='menu4'>{headerMenu.menu4}</span>
            ) : null}
          </div>
        </article>
        <article className='right flex_row_center g-16px'>
          <div className='h_alarm_wrap' ref={alarmRef}>
            <button
              type='button'
              className='header_alarm'
              aria-label='알림'
              onClick={() => setIsAlarmOpen((prev) => !prev)}
            >
              {showAlarmCount ? (
                <div className='alarm_count'>{displayUnreadCount}</div>
              ) : null}
            </button>
            <HeaderAlarmPanel
              isOpen={isAlarmOpen}
              onClose={() => setIsAlarmOpen(false)}
              items={items}
              unreadCount={unreadCount}
              isCountReady={isCountReady}
              isFetched={isFetched}
              onMarkAsRead={(notificationId) => markAsRead({ notificationId })}
              onDelete={confirmDeleteNotification}
              isReadPending={isReadPending}
              isDeletePending={isDeletePending}
            />
          </div>
        </article>
      </div>
    </header>
  );
};

export default Header;
