import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useLocation } from 'react-router-dom';
import type { GetNotificationListForm } from '../../interface/notification';
import {
  getExperienceMaterialRequestPath,
  getExperiencePurchaseRequestPath,
} from '../experience/experienceMaterialRegisterPath';
import {
  markExperienceNotificationRead,
  useExperienceNotifications,
} from '../experience/experienceNotificationStore';
import useGoToNavigation from '../hooks/useGoToNavigation';
import { useModal } from '../hooks/useModal';
import { siteInfo } from '../state';

interface NotificationPopupProps {
  onClose?: () => void;
  position?: { x: number; y: number };
}

const ExperienceNotificationPopup = ({
  onClose,
  position,
}: NotificationPopupProps) => {
  const { pathname } = useLocation();
  const site = useAtomValue(siteInfo);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const notifications = useExperienceNotifications();

  const handleDeleteNotification = (id: number | null) => {
    handleModal({
      isOpen: true,
      title: '알림 삭제',
      contents: '해당 알림을 읽음 처리 하시겠습니까?',
      type: 'select',
      callback: () => {
        if (id != null) {
          markExperienceNotificationRead(id);
        }
      },
    });
  };

  const handleNavigateRequest = (notification: GetNotificationListForm) => {
    markExperienceNotificationRead(notification.id);

    if (Number(notification.requestType) === 1) {
      goToNavigation(
        getExperienceMaterialRequestPath(pathname),
        { id: notification.requestId },
        false,
      );
      localStorage.setItem('modalOpen', 'true');
    } else if (Number(notification.requestType) === 2) {
      goToNavigation(
        getExperiencePurchaseRequestPath(pathname),
        { id: notification.requestId },
        false,
      );
      localStorage.setItem('modalOpen', 'true');
    }

    onClose?.();
  };

  const handleFindSiteName = () => site?.siteName ?? '체험 현장';

  const sortedNotifications = [...notifications]
    .filter((notification) => Number(notification.isRead) === 0)
    .sort(
      (a, b) => dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf(),
    );

  return (
    <div
      className='popup_wrap'
      style={{
        position: 'fixed',
        left: position ? position.x - 150 : '50%',
        top: position ? position.y : '55px',
        zIndex: 1000,
      }}
    >
      <div className='popup_contents'>
        <header className='popup_header'>
          <h3>알림</h3>
          <button className='modal_closed' onClick={onClose}>
            <img
              alt='closed icon'
              src={`${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed.svg`}
            />
          </button>
        </header>

        <main className='popup_main'>
          <ul className='alert_list'>
            {sortedNotifications.length > 0 ? (
              sortedNotifications.map((notification) => (
                <li key={notification.id}>
                  <div className='flex_row_between align_start g-8px mb-10px'>
                    <p className='ft-14px'>
                      <strong className='bold ft-14px'>
                        {handleFindSiteName()}
                      </strong>
                      현장의{' '}
                      {Number(notification.requestType) === 1
                        ? '자재요청 '
                        : Number(notification.requestType) === 2
                          ? '구매요청 '
                          : '-'}{' '}
                      품목이{' '}
                      <strong className='ft-14px bold'>
                        {notification.status === '5' ? '반려' : '요청 취소'}
                      </strong>
                      되었습니다.
                    </p>
                    <button
                      className='alert_closed'
                      onClick={() =>
                        handleDeleteNotification(notification.id)
                      }
                    >
                      <img
                        alt='closed icon'
                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/list_closed_icon.svg`}
                      />
                    </button>
                  </div>
                  <p className='bold ft-14px mb-5px'>{notification.product}</p>
                  <div className='flex_row_between_center'>
                    <span className='date'>
                      {dayjs(notification.createdAt).format('YYYY.MM.DD')}
                    </span>
                    <button
                      className='shortcut'
                      onClick={() => handleNavigateRequest(notification)}
                    >
                      확인하기
                    </button>
                  </div>
                </li>
              ))
            ) : (
              <li className='text-center mt-20px'>❗️알림이 없습니다.</li>
            )}
          </ul>
        </main>
      </div>
    </div>
  );
};

export default ExperienceNotificationPopup;
