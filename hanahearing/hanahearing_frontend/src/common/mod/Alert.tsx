import { Modal } from 'react-bootstrap';
import { useModal } from '../hooks/useModal';
import { useEffect, useState } from 'react';
import { usePutAlertListAlertId } from '../hooks/usePutAlertListAlertId';
import { useGetAlertList } from '../hooks/useGetAlertList';
import { useDeleteAlertListAlertId } from '../hooks/useDeleteAlertListAlertId';
import useGoToNavigation from '../hooks/useGoNavigation';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../state';
import { useBase64 } from '../hooks/useBase64';
import dayjs from 'dayjs';
import PaginationSub from '../component/pagination/PaginationSub';

// className: my_modal modal_alarm
// title: 내 알림

export interface AlertData {
  alertId: number;
  createdAt: string; // ISO 날짜 문자열
  updatedAt: string;
  deletedAt: string;
  title: string;
  refId: number;
  refType: string;
  userId: number;
  isRead: boolean;
  isShow: boolean;
  franchiseId: number;
  franchiseName: string;
}

export interface AlertDataResponse {
  alertDataList: AlertData[];
  totalCount: number;
}

const Alert = ({ setIsAlarm }: { setIsAlarm: (value: number) => void }) => {
  const jwt = useAtomValue(jwtInfo);
  const { encode } = useBase64();
  const [pageNo, setPageNo] = useState<number>(1);
  const { resetModal, handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { data: getAlertList } = useGetAlertList(pageNo);
  const { mutate: putAlertListAlertId } = usePutAlertListAlertId();
  const { mutate: deleteAlertListAlertId } = useDeleteAlertListAlertId();

  const handleClose = () => resetModal(4);

  const handleAlertRead = (num: number, refType: string) => {
    // 공지사항이고 해당 계정이 추적 대상인 경우에만 특별 메시지
    const isNoticeTracked = refType === 'N' && !jwt?.isBoardExcluded;

    handleModal({
      isOpen: true,
      title: isNoticeTracked ? '공지사항 읽음 처리' : '알림 읽음 처리',
      contents: isNoticeTracked
        ? '해당 공지사항 알림을 읽음 처리하시겠습니까?\n읽음 처리 시 공지사항을 확인한 것으로 기록됩니다.'
        : '해당 알림을 읽음 처리하시겠습니까?',
      type: 'warning',
      callback: () => putAlertListAlertId(num),
    });
  };

  const handleDelete = (num: number) => {
    handleModal({
      isOpen: true,
      title: '알림 삭제',
      contents: '해당 알림을 삭제하시겠습니까?',
      type: 'warning',
      callback: () => deleteAlertListAlertId(num),
    });
  };

  const handleDetail = (item: AlertData) => {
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
    } else if (item.refType === 'S') {
      goToNavigation(`board/survey/result/${item.refId}`, {}, true);
    }
  };

  useEffect(() => {
    if (getAlertList) setIsAlarm(getAlertList?.unreadCount);
  }, [getAlertList]);

  return (
    <>
      <Modal.Body className="pe-5px">
        <div className="alarms_wrap">
          <ul
            style={{
              textAlign:
                getAlertList?.alertDataList?.length === 0 ? 'center' : 'left',
            }}
          >
            {getAlertList?.alertDataList?.length > 0
              ? getAlertList?.alertDataList?.map((item: AlertData) => (
                  <li
                    key={item.alertId}
                    onClick={() => {
                      if (!item.isRead)
                        handleAlertRead(item.alertId, item.refType);
                    }}
                    style={{
                      background: item.isRead ? '#fff' : '#eef6ff',
                      cursor: item.isRead ? 'default' : 'pointer',
                      height: 'fit-content',
                      padding: '10px',
                    }}
                  >
                    <div className="alarm_lft">
                      <div className="line1">
                        {item.title}
                        {item.franchiseName && item.franchiseName !== ''
                          ? `(${item.franchiseName})`
                          : ''}
                      </div>
                      <div className="line2">
                        {item.createdAt
                          ? dayjs(item.createdAt).format('YYYY-MM-DD HH:mm:ss')
                          : '-'}
                      </div>
                    </div>
                    <div className="alarm_right">
                      <button
                        className="btn btn-default p-0 mb-10px"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(item.alertId);
                        }}
                      >
                        <img
                          className="me-10px"
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_del_alarm.svg'
                          }
                          alt=""
                        />
                      </button>
                      {item.refType !== 'U' && (
                        <button
                          className="btn btn-default p-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDetail(item);
                          }}
                        >
                          바로가기
                          <img
                            className="ms-10px"
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/icon_arrow_alarm.png'
                            }
                            alt=""
                          />
                        </button>
                      )}
                    </div>
                  </li>
                ))
              : '조회된 데이터가 없습니다.'}
          </ul>
          {getAlertList?.totalCount > 0 && (
            <PaginationSub
              totalCount={getAlertList?.totalCount || 0}
              currentPage={pageNo}
              onChangeCallback={setPageNo}
            />
          )}
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button className="btn btn-primary w-60px btn_sm" onClick={handleClose}>
          확인
        </button>
      </Modal.Footer>
    </>
  );
};

export default Alert;
