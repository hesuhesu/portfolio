import dayjs from 'dayjs';
import { useModal } from '../../../../../../common/hooks/useModal';
import usePutCustomerMiddleReserveStatus from '../../hooks/usePutCustomerMiddleReserveStatus';
import { CustomerMiddleReserveType } from '../../interface';
import useDeleteReserveReserveId from '../../hooks/useDeleteReserveReserveId';
import { useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import React from 'react';

interface Props {
  card: CustomerMiddleReserveType;
  btnModify?: (card: CustomerMiddleReserveType) => any;
  btnSave?: (data: any) => void;
  showCustomerButton?: boolean;
  hideEditButton?: boolean;
}

export default function CardReserve({
  card,
  btnModify,
  btnSave,
  showCustomerButton = false,
  hideEditButton = false,
}: Props) {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  // 예약 카드 상태 변경, i => 2-방문확인, 3-방문안함, 4-예약취소
  const { mutate: mutatePutCustomerMiddleReserve } =
    usePutCustomerMiddleReserveStatus();
  const { mutate: deleteReserveReserveId } = useDeleteReserveReserveId();

  const { id: customerId } = useParams();
  const gcci = qc.getQueryData([
    'getCustomerCustomerId',
    Number(customerId) ?? null,
  ]);
  const getCustomerCustomerId = (gcci as any)?.data;
  const getCustomerCustomerIdPhoneNumberList =
    getCustomerCustomerId?.result?.customerPhoneNumberList;

  const btnChangeStatus = (
    newStatus: number,
    franchiseId: number,
    isSkipSend = false,
  ) => {
    mutatePutCustomerMiddleReserve({
      reserveAt: card.reserveAt ?? undefined,
      reserveId: card.reserveId,
      newStatus,
      franchiseId,
      isSkipSend,
    });
  };

  const btnGoToCustomerPage = () => {
    if (card) {
      const url = `${process.env.PUBLIC_URL}/customer/management/${card.customerId}?rs=${card.reserveId ?? ''}`;
      window.open(url, '_blank');
    }
  };

  // 재예약
  const handleReReserve = () => {
    handleModal({
      isOpen: true,
      title: '일정 재예약',
      contents: '해당 예약을 동일 시간대로 재예약 하시겠습니까?',
      type: 'warning',
      callback: () => {
        if (
          !getCustomerCustomerIdPhoneNumberList ||
          getCustomerCustomerIdPhoneNumberList?.length < 1
        ) {
          handleModal({
            isOpen: true,
            contents:
              '등록된 연락처가 없어 예약 문자가 발송되지 않습니다. 진행하시겠습니까?',
            type: 'warning',
            callback: () => {
              deleteReserveReserveId(card.reserveId, {
                onSuccess: (res) => {
                  if (String(res?.data?.code) === '0000') {
                    btnSave?.(card);
                  }
                },
              });
            },
          });
        } else {
          deleteReserveReserveId(card.reserveId, {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000') {
                btnSave?.(card);
              }
            },
          });
        }
      },
    });
  };

  // 예약 기록 삭제
  const handleDeleteReserve = () => {
    handleModal({
      isOpen: true,
      title: '예약 기록 삭제',
      contents: '정말로 예약 기록을 삭제하시겠습니까?',
      type: 'warning',
      callback: () => {
        deleteReserveReserveId(card.reserveId, {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000') {
              qc.invalidateQueries({ queryKey: ['getCustomerMiddleCard'] });
              handleModal({
                isOpen: true,
                type: 'alert',
                contents: '예약 기록이 삭제되었습니다.',
              });
            }
          },
        });
      },
    });
  };

  const handleNotFunction = () => {
    handleModal({
      isOpen: true,
      title: '알림',
      contents: '개발 중입니다. 잠시만 기다려주세요..!',
      type: 'error',
    });
  };

  return (
    <div className="card mycard yellow mt-20px">
      <div className="card-body">
        {showCustomerButton && (
          <button
            className="btn btn-rounded btn-dark w-190px btn_xs btn_floating_top lg f-12"
            onClick={btnGoToCustomerPage}
          >
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/icon_user_gr.png'}
              alt=""
            />
            {card.customerAlias || card.customerName}
            <span>
              <span>
                {card.customerBirth
                  ? dayjs(card.customerBirth).format('YYYY년 MM월 DD일')
                  : null}
              </span>
            </span>
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/icon_arrow_gr.png'}
              alt=""
            />
          </button>
        )}
        <div className="card mycard">
          <div className="card-body">
            <div className="resv_header">
              <div className="resv_info">
                <img
                  src={
                    process.env.PUBLIC_URL + '/assets/icons/icon_orange_cal.png'
                  }
                  alt=""
                />
                <div>
                  <div className="line1 important-14px">
                    {card.franchiseName ?? ''}
                    <span>{card.purposeName}</span>
                    <span
                      className={
                        card.status === 2
                          ? 'blue'
                          : card.status === 3 || card.status === 4
                            ? 'red'
                            : ''
                      }
                    >
                      {card.statusName ?? '-'}
                    </span>
                  </div>
                  <div className="line2 important-14px">
                    {card.hearingAidInfoList.length === 0
                      ? '-'
                      : card.hearingAidInfoList?.map((aid, idx) => {
                          let text = '';

                          // 구분자 추가
                          idx !== 0 && (text += ' / ');

                          // 방향 텍스트
                          aid.side && (text += aid.side);

                          // 보청기명 텍스트
                          aid.productDetailData?.productName &&
                            (text += `: ${aid.productDetailData.productName}`);

                          // 출력명 텍스트
                          aid.productDetailData?.hearingAidOutputName &&
                            aid.productDetailData?.hearingAidOutputName
                              .length !== 0 &&
                            (text += `(${aid.productDetailData.hearingAidOutputName})`);

                          // 배터리 텍스트
                          aid.productDetailData?.battery &&
                            (text += `-${aid.productDetailData?.batteryName}`);

                          return text;
                        })}
                  </div>
                </div>
              </div>
              <div className="resv_date important-14px">
                <span>예약일시</span>
                {dayjs(card.reserveAt).isValid() &&
                  dayjs(card.reserveAt).format('YYYY.MM.DD hh:mm A')}
              </div>
            </div>
            <div className="resv_content apply_white_space important-14px">
              {card.content ?? ''}
            </div>
            <div className="resv_footer">
              <div className="info important-14px">
                {card.managerName ?? ''}({card.franchiseName ?? ''})
                <span title="등록일자">
                  {dayjs(card.createdAt).isValid() &&
                    dayjs(card.createdAt).format('YYYY-MM-DD HH:mm:ss')}
                </span>
              </div>
              <div className="flex-center-end">
                <button
                  className="btn btn-primary w-75p btn_xs"
                  onClick={() => btnChangeStatus(2, card.franchiseId)}
                >
                  방문확인
                </button>
                <button
                  className="btn btn-dark w-75p btn_xs ms-5px"
                  onClick={() => btnChangeStatus(3, card.franchiseId)}
                >
                  방문안함
                </button>
                {card.status === 4 ? (
                  <>
                    <button
                      className="btn btn-warning color-2 w-75p btn_xs ms-5px"
                      onClick={handleReReserve}
                    >
                      재예약
                    </button>
                    <button
                      className="btn btn-danger color-4 w-75p btn_xs ms-5px"
                      onClick={handleDeleteReserve}
                    >
                      기록 삭제
                    </button>
                  </>
                ) : (
                  <button
                    className="btn btn-light color-4 w-75p btn_xs ms-5px"
                    onClick={() => btnChangeStatus(4, card.franchiseId)}
                  >
                    예약취소
                  </button>
                )}
                {!hideEditButton && (
                  <button
                    className="btn btn-light color-2 w-75p btn_xs ms-5px"
                    onClick={() => btnModify?.(card)}
                  >
                    수정
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
