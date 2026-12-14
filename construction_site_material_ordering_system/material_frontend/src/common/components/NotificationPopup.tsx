import dayjs from 'dayjs';
import { useAtom, useAtomValue } from 'jotai';
import { usePostNotificationId } from '../../hooks/notification/usePostNotificationId';
import { useGetSiteCompany } from '../../hooks/site/useGetSiteCompany';
import { GetNotificationListForm } from '../../interface/notification';
import {
  defaultGetSiteCompanyApiForm,
  GetSiteFormList,
} from '../../interface/site';
import { useDeviceType } from '../hooks/useDeviceType';
import useGoToNavigation from '../hooks/useGoToNavigation';
import { useModal } from '../hooks/useModal';
import { useRole } from '../hooks/useRole';
import { jwtInfo, siteInfo, siteListInfo } from '../state';

interface NotificationPopupProps {
  data: GetNotificationListForm[];
  onClose?: () => void;
  position?: { x: number; y: number };
}

const NotificationPopup = ({
  data,
  onClose,
  position,
}: NotificationPopupProps) => {
  const jwt = useAtomValue(jwtInfo);
  const [site, setSite] = useAtom(siteInfo);
  const siteList = useAtomValue(siteListInfo);

  const { role } = useRole();
  const device = useDeviceType();

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const { data: getSiteCompany } = useGetSiteCompany(
    {
      ...defaultGetSiteCompanyApiForm,
      companyId: jwt?.companyInfo?.companyId ?? null,
    },
    role === 2 ? 1 : 2,
  );

  const { mutate: postNotificationId } = usePostNotificationId();

  const handleDeleteNotification = (id: number | null) => {
    handleModal({
      isOpen: true,
      title: '알림 삭제',
      contents: '해당 알림을 읽음 처리 하시겠습니까?',
      type: 'select',
      callback: () => {
        postNotificationId(id);
      },
    });
  };

  const handleNavigateRequest = (notification: GetNotificationListForm) => {
    if (role === 2) {
      postNotificationId(notification.id, {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000') {
            localStorage.setItem(
              'site',
              JSON.stringify(
                getSiteCompany?.list?.find(
                  (site: GetSiteFormList) =>
                    site.siteId === notification.siteId,
                ) ?? null,
              ),
            );
            setSite(
              getSiteCompany?.list?.find(
                (site: GetSiteFormList) => site.siteId === notification.siteId,
              ) ?? null,
            );
          }
        },
      });
    } else {
      postNotificationId(notification.id, {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000') {
            localStorage.setItem(
              'site',
              JSON.stringify(
                siteList?.find((site) => site.siteId === notification.siteId) ??
                  null,
              ),
            );
            setSite(
              siteList?.find((site) => site.siteId === notification.siteId) ??
                null,
            );
          }
        },
      });
    }
    // if (!site) {
    //   handleModal({
    //     isOpen: true,
    //     contents: '현장을 선택해주세요.',
    //     type: 'alert',
    //   });
    //   return;

    // }

    if (Number(notification.requestType) === 1) {
      goToNavigation(
        `${device === 'mobile' ? 'm/' : ''}material-request`,
        { id: notification.requestId },
        false,
      );
      localStorage.setItem('modalOpen', 'true');
    } else if (Number(notification.requestType) === 2) {
      goToNavigation(
        `${device === 'mobile' ? 'm/' : ''}purchase-request`,
        { id: notification.requestId },
        false,
      );
      localStorage.setItem('modalOpen', 'true');
    }
  };

  const handleFindSiteName = (siteId: number) => {
    if (role === 2) {
      return getSiteCompany?.list?.find(
        (site: GetSiteFormList) => site.siteId === siteId,
      )?.siteName;
    } else {
      return siteList?.find((site) => site.siteId === siteId)?.siteName;
    }
  };

  const sortedNotifications = [...data]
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
              sortedNotifications.map(
                (notification: GetNotificationListForm) => (
                  <li key={notification.id}>
                    <div className='flex_row_between align_start g-8px mb-10px'>
                      <p className='ft-14px'>
                        <strong className='bold ft-14px'>
                          {handleFindSiteName(notification.siteId)}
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
                    <p className='bold ft-14px mb-5px'>
                      {notification.product}
                    </p>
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
                ),
              )
            ) : (
              <li className='text-center mt-20px'>❗️알림이 없습니다.</li>
            )}
          </ul>
        </main>
      </div>
    </div>
  );
};

export default NotificationPopup;
