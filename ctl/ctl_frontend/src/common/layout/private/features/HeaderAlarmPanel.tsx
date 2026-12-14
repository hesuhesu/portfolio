/**
 * @file 헤더 알림 드롭다운 패널
 * @description 알림 목록 · 읽지 않은 건수 뱃지 · 읽음/삭제/상세 이동
 * @see NEED_APPROVE — 승인 요청 카드 / VERIFY_ALARM — 검증 알림 카드
 * @see hooks/useHeaderNotifications.ts
 */
import TotalBtn from '../../../components/button/TotalBtn';
import useGoToNavigation from '../../../hooks/useGoToNavigation';
import {
  formatApprovalRequestDate,
  formatApproverLabel,
  getApprovalStatusDisplay,
} from '../../../../pages/approval-management/approval-processing/main/hooks/approvalProcessingDisplay';
import {
  formatDisplayCount,
  formatDisplayDateTime,
} from '../../../utils/format';
import {
  getNotificationRequesterName,
  getNotificationTypeLabel,
  HeaderNotificationItem,
  isVerifyAlarmNotification,
} from '../hooks/headerNotificationUtils';

type HeaderAlarmPanelProps = {
  isOpen: boolean;
  onClose: () => void;
  items: HeaderNotificationItem[];
  unreadCount: number;
  isCountReady: boolean;
  isFetched: boolean;
  onMarkAsRead: (notificationId: number) => void;
  onDelete: (notificationId: number) => void;
  isReadPending: boolean;
  isDeletePending: boolean;
};

/** 승인 처리 화면으로 이동 — 선택 문서 state 전달 */
const APPROVAL_PROCESSING_PATH = 'approval-management/approval-processing';

const HeaderAlarmPanel = ({
  isOpen,
  onClose,
  items,
  unreadCount,
  isCountReady,
  isFetched,
  onMarkAsRead,
  onDelete,
  isReadPending,
  isDeletePending,
}: HeaderAlarmPanelProps) => {
  const { goToNavigation } = useGoToNavigation();

  if (!isOpen) return null;

  const displayUnreadCount = formatDisplayCount(unreadCount, isCountReady);

  const handleOpenDocument = (progressStatusId?: number) => {
    if (!progressStatusId) return;
    onClose();
    goToNavigation(
      APPROVAL_PROCESSING_PATH,
      { approvalDocumentId: progressStatusId },
      false,
    );
  };

  return (
    <div className='popup_wrap'>
      <div className='popup_header'>
        <h3>
          알림
          <div className='alarm_badge'>{displayUnreadCount}</div>
        </h3>
        <button
          type='button'
          className='modal_closed'
          aria-label='닫기'
          onClick={onClose}
        >
          <img
            alt='closed icon'
            src={`${import.meta.env.VITE_BASE_URL}/assets/icons/modal_closed.svg`}
            className='closed button'
          />
        </button>
      </div>
      <div className='popup_main scroll'>
        {!isFetched ? (
          <p className='f-14px t-777 pd-16px'>알림을 불러오는 중입니다.</p>
        ) : items.length === 0 ? (
          <p className='f-14px t-777 pd-16px'>알림이 없습니다.</p>
        ) : (
          items.map((item) => {
            const isVerifyAlarm = isVerifyAlarmNotification(item);
            const statusDisplay = getApprovalStatusDisplay(item.status);
            const isRead = item.isRead === true;
            const notificationId = item.id;
            const typeLabel = getNotificationTypeLabel(item);

            if (isVerifyAlarm) {
              return (
                <article key={notificationId} className='alarm_item'>
                  <div className='flex_row_between_center'>
                    <div className='flex_row_center g-8px'>
                      <span className='status blue2'>{typeLabel}</span>
                    </div>
                    <button
                      type='button'
                      className='trash_icon'
                      aria-label='삭제'
                      title='삭제'
                      disabled={isDeletePending || notificationId == null}
                      onClick={() => {
                        if (notificationId != null) {
                          onDelete(notificationId);
                        }
                      }}
                    />
                  </div>
                  <div className='grey_line flex_col g-8px pd-10px mtb-10px'>
                    <p className='f-13px lh-140 t-000'>
                      {item.description?.trim() || '검증 알림이 도착했습니다.'}
                    </p>
                    <div className='grid_2_wrap g-5px'>
                      <div className='flex_col g-8px'>
                        <p className='f-500 f-12px t-grey lh-120'>B/L No.</p>
                        <span className='f-12px lh-120'>
                          {item.billOfLandingNumber ?? '-'}
                        </span>
                      </div>
                      <div className='flex_col g-8px'>
                        <p className='f-500 f-12px t-grey lh-120'>INV No.</p>
                        <span className='f-12px lh-120'>
                          {item.invoiceNo ?? '-'}
                        </span>
                      </div>
                      <div className='flex_col g-8px col_span_2'>
                        <p className='f-500 f-12px t-grey lh-120'>기록일자</p>
                        <span className='f-12px lh-120'>
                          {formatDisplayDateTime(item.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className='flex_row_between_center'>
                    <button
                      type='button'
                      className='detail_btn'
                      disabled={!item.progressStatusId}
                      onClick={() => handleOpenDocument(item.progressStatusId)}
                    >
                      확인하기
                    </button>
                    <TotalBtn
                      btnText={isRead ? '읽음' : '읽음처리'}
                      className={isRead ? 'lightgrey op100' : 'grey1 check'}
                      disabled={
                        isRead || isReadPending || notificationId == null
                      }
                      onClick={() => {
                        if (notificationId != null && !isRead) {
                          onMarkAsRead(notificationId);
                        }
                      }}
                    />
                  </div>
                </article>
              );
            }

            return (
              <article key={notificationId} className='alarm_item'>
                <div className='flex_row_between_center'>
                  <div className='flex_row_center g-8px'>
                    {item.isEmergency ? (
                      <span className='status red2'>긴급</span>
                    ) : (
                      <span className='f-500 f-14px t-000'>-</span>
                    )}
                    <span className={statusDisplay.className}>
                      {statusDisplay.label}
                    </span>
                  </div>
                  <button
                    type='button'
                    className='trash_icon'
                    aria-label='삭제'
                    title='삭제'
                    disabled={isDeletePending || notificationId == null}
                    onClick={() => {
                      if (notificationId != null) {
                        onDelete(notificationId);
                      }
                    }}
                  />
                </div>
                <div className='grey_line grid_2_wrap g-5px pd-10px mtb-10px'>
                  <div className='flex_col g-8px'>
                    <p className='f-500 f-12px t-grey lh-120'>B/L No.</p>
                    <span className='f-12px lh-120'>
                      {item.billOfLandingNumber ?? '-'}
                    </span>
                  </div>
                  <div className='flex_col g-8px'>
                    <p className='f-500 f-12px t-grey lh-120'>INV No.</p>
                    <span className='f-12px lh-120'>
                      {item.invoiceNo ?? '-'}
                    </span>
                  </div>
                  <div className='flex_col g-8px'>
                    <p className='f-500 f-12px t-grey lh-120'>수입자/ 요청자</p>
                    <span className='f-12px lh-120'>
                      {getNotificationRequesterName(item)}
                    </span>
                  </div>
                  <div className='flex_col g-8px'>
                    <p className='f-500 f-12px t-grey lh-120'>승인자</p>
                    <span className='f-12px lh-120'>
                      {formatApproverLabel(
                        item.approverName,
                        item.approverPosition,
                      )}
                    </span>
                  </div>
                  <div className='flex_col g-8px'>
                    <p className='f-500 f-12px t-grey lh-120'>요청일자</p>
                    <span className='f-12px lh-120'>
                      {formatApprovalRequestDate(item.requestDate)}
                    </span>
                  </div>
                  <div className='flex_col g-8px'>
                    <p className='f-500 f-12px t-grey lh-120'>기록일자</p>
                    <span className='f-12px lh-120'>
                      {formatDisplayDateTime(item.createdAt)}
                    </span>
                  </div>
                </div>
                <div className='flex_row_between_center'>
                  <button
                    type='button'
                    className='detail_btn'
                    disabled={!item.progressStatusId}
                    onClick={() => handleOpenDocument(item.progressStatusId)}
                  >
                    확인하기
                  </button>
                  <TotalBtn
                    btnText={isRead ? '읽음' : '읽음처리'}
                    className={isRead ? 'lightgrey op100' : 'grey1 check'}
                    disabled={isRead || isReadPending || notificationId == null}
                    onClick={() => {
                      if (notificationId != null && !isRead) {
                        onMarkAsRead(notificationId);
                      }
                    }}
                  />
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
};

export default HeaderAlarmPanel;
