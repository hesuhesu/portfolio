import { ToastContainer } from 'react-bootstrap';
import { AlertData } from '../../mod/Alert';
import Modal from 'react-bootstrap/Modal';
import { useGetAlertPopper } from '../../hooks/useGetAlertPopper';
import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { getAlertListApi } from '../../../api/common/alert';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../state';
import useGoToNavigation from '../../hooks/useGoNavigation';
import { useBase64 } from '../../hooks/useBase64';
import { useDismissAllAlertPopperMutation } from '../../hooks/useDismissAllAlertPopperMutation';

const MAX_TOAST = 10;

const getStoredAlerts = (userId: string | number | undefined): AlertData[] => {
  if (!userId) return [];
  const stored = localStorage.getItem('toast');
  if (!stored) return [];
  try {
    const parsed = JSON.parse(stored);
    return parsed?.[userId] ?? [];
  } catch {
    return [];
  }
};

const setStoredAlerts = (
  userId: string | number | undefined,
  alerts: AlertData[],
) => {
  if (!userId) return;

  const stored = localStorage.getItem('toast');
  let parsed: Record<string, AlertData[]> = {};
  if (stored) {
    try {
      parsed = JSON.parse(stored);
    } catch {
      parsed = {};
    }
  }

  if (alerts.length === 0) {
    delete parsed[userId];
  } else {
    parsed[userId] = alerts;
  }

  localStorage.setItem('toast', JSON.stringify(parsed));
};

const Toast = ({ setIsAlarm }: { setIsAlarm: (value: number) => void }) => {
  const qc = useQueryClient();
  const jwt = useAtomValue(jwtInfo);
  const { encode } = useBase64();

  const { goToNavigation } = useGoToNavigation();

  const [alerts, setAlerts] = useState<AlertData[]>([]);

  const { mutateAsync: dismissAllToastQueue } =
    useDismissAllAlertPopperMutation();

  useEffect(() => {
    if (jwt?.userId) {
      setAlerts(getStoredAlerts(jwt?.userId));
    } else {
      setAlerts([]);
    }
  }, [jwt?.userId]);

  // 서버에서 추가 alert 가져오기
  const storedAlerts = getStoredAlerts(jwt?.userId);
  const remainingCount = Math.max(MAX_TOAST - storedAlerts.length, 0);

  // userId 값 기준으로 캐싱
  const { data: getAlertPopper, isFetching } = useGetAlertPopper({
    num: remainingCount,
    enabled: !!jwt?.userId && remainingCount > 0,
    userId: jwt?.userId,
  });

  useEffect(() => {
    refreshData();
    if (!isFetching && getAlertPopper?.alertDataList?.length) {
      const currentAlerts = getStoredAlerts(jwt?.userId);
      const newAlerts = [...currentAlerts, ...getAlertPopper?.alertDataList];

      setStoredAlerts(jwt?.userId, newAlerts);
      setAlerts(newAlerts);
    }
  }, [getAlertPopper, isFetching, jwt?.userId]);

  const handleClose = (id: number) => {
    if (!jwt?.userId) return;
    const currentAlerts = getStoredAlerts(jwt?.userId);
    const updated = currentAlerts.filter((item) => item.alertId !== id);

    setStoredAlerts(jwt?.userId, updated);
    setAlerts(updated);
  };

  // 서버 popper 대기분까지 표시 안 함 처리 후 로컬 토스트 큐 비움
  const handleCloseAll = async () => {
    if (!jwt?.userId) return;
    try {
      await dismissAllToastQueue();
      setStoredAlerts(jwt.userId, []);
      setAlerts([]);
      await refreshData();
    } catch {
      /* 실패 시 useDismissAllAlertPopperMutation onError */
    }
  };

  const refreshData = async () => {
    const latest = await qc.fetchQuery({
      queryKey: ['getAlertList'],
      queryFn: () => getAlertListApi(1).then((res) => res.data.result),
    });
    setIsAlarm(latest.unreadCount);
  };

  const handleNavigate = (item: AlertData) => () => {
    // 약관 동의 여부 확인 후 미동의 시 네비게이션 차단
    /*const isTermsAgreed =
      localStorage.getItem('hanahearing_termsAgreed') === 'true';
    if (!isTermsAgreed) {
      return; // 약관 미동의 시 네비게이션 차단
    }*/

    // 1. 먼저 alerts 상태에서 삭제
    setAlerts((prev) => prev.filter((a) => a.alertId !== item.alertId));

    // 2. localStorage에서도 삭제
    const current = getStoredAlerts(jwt?.userId);
    const updated = current.filter((a) => a.alertId !== item.alertId);
    setStoredAlerts(jwt?.userId, updated);
    // 공지사항
    if (item.refType === 'N') {
      // handleModal({
      //   isOpen: true,
      //   title: '공지사항 이동',
      //   contents: '해당 공지사항으로 넘어가시겠습니까?',
      //   type: 'warning',
      //   callback: () =>
      //     goToNavigation(`board/announcement/detail/${item.refId}`, {}, true),
      // });
      goToNavigation(`board/announcement/detail/${item.refId}`, {}, true);
    }
    // 주문
    else if (item.refType === 'O') {
      item.alertId;
      // handleModal({
      //   isOpen: true,
      //   title: '주문상세 이동',
      //   contents: '해당 주문 상세 내역으로 넘어가시겠습니까?',
      //   type: 'warning',
      //   callback: () => {
      //     if (jwt?.role === '1')
      //       // 본부
      //       goToNavigation(
      //         `order/detail/search/${encode(item.refId)}/${encode(item.refId)}`,
      //         {},
      //         true,
      //       );
      //     // 가맹점
      //     else
      //       goToNavigation(
      //         `order/management/detail/${encode(item.refId)}/${encode(item.refId)}`,
      //         {},
      //         true,
      //       );
      //   },
      // });
      if (jwt?.role === '1')
        // 본부
        goToNavigation(
          `order/detail/search/${encode(item.refId)}/${encode(item.refId)}`,
          {},
          true,
        );
      // 가맹점
      else
        goToNavigation(
          `order/management/detail/${encode(item.refId)}/${encode(item.refId)}`,
          {},
          true,
        );
    }
    // 반품
    else if (item.refType === 'R') {
      // handleModal({
      //   isOpen: true,
      //   title: '반품 내역 이동',
      //   contents: '해당 반품 내역으로 넘어가시겠습니까?',
      //   type: 'warning',
      //   callback: () =>
      //     goToNavigation(`returns/management/${item.refId}`, {}, true),
      //   depth: 5,
      // });
      goToNavigation(`returns/management/${item.refId}`, {}, true);
    }
  };

  return (
    <>
      {alerts.map((alert, idx) => (
        <ToastContainer
          key={alert.alertId}
          className={`p-3 msg msg_${alerts.length - idx} pointer`}
          onClick={handleNavigate(alert)}
        >
          <Modal.Dialog className="my_notification">
            <Modal.Header
              closeButton
              onHide={() => handleClose(alert.alertId)}
              onClick={(e) => e.stopPropagation()}
            >
              <Modal.Title>메세지 알림창</Modal.Title>
              <button
                type="button"
                className="btn btn-link p-0 ms-auto me-10px text-white text-decoration-none"
                onClick={(e) => {
                  e.stopPropagation();
                  void handleCloseAll();
                }}
              >
                모두닫기
              </button>
            </Modal.Header>
            <Modal.Body>
              <p>
                {alert.franchiseName && alert.franchiseName !== ''
                  ? `[${alert.franchiseName}]`
                  : ''}
              </p>
              <p>{alert.title || '메시지 내용'}</p>
            </Modal.Body>
          </Modal.Dialog>
        </ToastContainer>
      ))}
    </>
  );
};

export default Toast;
