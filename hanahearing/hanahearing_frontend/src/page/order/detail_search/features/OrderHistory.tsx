import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import { GetOrdersFranchiseIdOrdersIdForm } from '../../interface/management_detail';
import { useModal } from '../../../../common/hooks/useModal';
import InnerEarModal from '../../mod/InnerEarModal';
import EarMoldModal from '../../mod/EarMoldModal';
import EmptyTr from '../../../../common/component/EmptyTr';
import OpenEarModal from '../../mod/OpenEarModal';
import CancelReasonModal from '../modal/CancelReasonModal';
import { jwtInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import { useUpdateManufacturerOrderItemStatus } from '../hooks/useUpdateManufacturerOrderItemStatus';
import { useBase64 } from '../../../../common/hooks/useBase64';
import { useParams } from 'react-router-dom';
import dayjs from 'dayjs';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';

const OrderHistory = ({
  getOrdersFranchiseIdOrdersId,
}: {
  getOrdersFranchiseIdOrdersId: GetOrdersFranchiseIdOrdersIdForm;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const { decode } = useBase64();
  const { id, franchiseId } = useParams<{ id: string; franchiseId: string }>();
  const { goToNavigation } = useGoToNavigation();
  const canManageOrderStatus = jwt?.role === '4' || jwt?.role === '1';

  // Mutation 훅 사용
  const { mutate: updateStatus, isPending } =
    useUpdateManufacturerOrderItemStatus();

  const handleList = () => {
    goToNavigation(-1, {}, true);
  };

  const sumQuantity = getOrdersFranchiseIdOrdersId?.ordersItemDataList
    ?.filter((item) => {
      if (!jwt?.manufacturerIds) return true;

      const list = jwt?.manufacturerIds.split(',').map(Number) || [];

      return list.includes(item.manufacturerId);
    })
    .reduce((acc, cur) => acc + cur.quantity, 0);
  const sumPrice = getOrdersFranchiseIdOrdersId?.ordersItemDataList?.reduce(
    (acc, cur) => acc + cur.purchaseTotalPrice,
    0,
  );

  // 가장 최근 상태를 찾는 함수
  const getLatestStatus = (item: any) => {
    const statuses = [
      { type: 'processed', time: item.processedAt },
      { type: 'hold', time: item.holdAt },
      { type: 'canceled', time: item.canceledAt },
    ].filter((s) => s.time);

    if (statuses.length === 0) return null;

    return statuses.reduce((latest, current) =>
      dayjs(current.time).isAfter(dayjs(latest.time)) ? current : latest,
    );
  };

  // 본부(관리자) 처리 건이면 시간 뒤에 [본부] 라벨을 붙여 표시한다.
  const formatStatusWithProcessedBy = (
    dateTime: string | null,
    processedByUserId: number | null | undefined,
  ) => {
    if (!dateTime) return '-';
    const formatted = dayjs(dateTime).format('YYYY-MM-DD HH:mm');
    return processedByUserId ? `${formatted} [본부]` : formatted;
  };

  // 주문 후 24시간 이내인지 확인하는 함수
  const isWithin24Hours = () => {
    console.log(getOrdersFranchiseIdOrdersId, 'getOrdersFranchiseIdOrdersId');
    const createdAt = getOrdersFranchiseIdOrdersId?.ordersData?.createdAt;
    if (!createdAt) return false;
    const hoursDiff = dayjs().diff(dayjs(createdAt), 'hour');
    return hoursDiff < 24;
  };

  // 취소 확정 핸들러
  const handleCancelConfirm = (
    ordersItemId: number,
    cancelReason: string,
    decodedFranchiseId: number,
    decodedOrdersId: number,
  ) => {
    updateStatus({
      ordersItemId,
      statusType: 'canceled',
      cancelReason,
      franchiseId: decodedFranchiseId,
      ordersId: decodedOrdersId,
    });
  };

  // 상태 변경 핸들러
  const handleStatusChange = (
    ordersItemId: number,
    statusType: 'processed' | 'hold' | 'canceled',
  ) => {
    const statusLabel = {
      processed: '접수',
      hold: '보류',
      canceled: '취소',
    }[statusType];

    // 취소인 경우 취소 사유 입력 모달 표시
    if (statusType === 'canceled') {
      handleModal({
        isOpen: true,
        type: '',
        modalSize: 'md',
        title: '주문 취소',
        className: 'my_modal',
        contents: (
          <CancelReasonModal
            ordersItemId={ordersItemId}
            franchiseId={decode(franchiseId ?? '')}
            ordersId={decode(id ?? '')}
            onConfirm={handleCancelConfirm}
            isPending={isPending}
          />
        ),
      });
      return;
    }

    // 접수/보류인 경우 기존 로직
    const contents = `해당 상품을 ${statusLabel} 처리하시겠습니까?`;

    handleModal({
      isOpen: true,
      type: 'warning',
      contents,
      callback: () => {
        updateStatus({
          ordersItemId,
          statusType,
          franchiseId: decode(franchiseId ?? ''),
          ordersId: decode(id ?? ''),
        });
      },
    });
  };

  const handleDetail = (
    ordersId: number,
    ordersItemId: number,
    hearingAidTypeKor: string,
    categoryName: string,
  ) => {
    if (
      hearingAidTypeKor.includes('귓속형') ||
      hearingAidTypeKor.includes('B') ||
      hearingAidTypeKor.includes('C')
    ) {
      handleModal({
        isOpen: true,
        noHeader: true,
        className: 'my_modal',
        modalSize: 'lg',
        title: '',
        contents: (
          <InnerEarModal
            franchiseId={getOrdersFranchiseIdOrdersId?.ordersData?.franchiseId}
            ordersId={ordersId}
            ordersItemId={ordersItemId}
          />
        ),
        type: '',
      });
    } else if (hearingAidTypeKor.includes('이어몰드')) {
      handleModal({
        isOpen: true,
        noHeader: true,
        className: 'my_modal',
        modalSize: 'lg',
        title: '',
        contents: (
          <EarMoldModal
            franchiseId={getOrdersFranchiseIdOrdersId?.ordersData?.franchiseId}
            ordersId={ordersId}
            ordersItemId={ordersItemId}
          />
        ),
        type: '',
      });
    } else {
      handleModal({
        isOpen: true,
        noHeader: true,
        className: 'my_modal', // my_modal my_modal_pb_0
        modalSize: 'lg',
        title: '',
        contents: (
          <OpenEarModal
            franchiseId={getOrdersFranchiseIdOrdersId?.ordersData?.franchiseId}
            ordersId={ordersId}
            ordersItemId={ordersItemId}
          />
        ),
        type: '',
      });
    }
    // handleModal({
    //     isOpen: true,
    //     noHeader: true,
    //     className: 'my_modal', // my_modal my_modal_pb_0
    //     modalSize: 'lg',
    //     title: '',
    //     contents: (
    //       <OpenEarModal
    //         franchiseId={getOrdersFranchiseIdOrdersId?.ordersData?.franchiseId}
    //         ordersId={ordersId}
    //         ordersItemId={ordersItemId}
    //       />
    //     ),
    //     type: '',
    //   });
  };
  const rainbowColors = [
    '#FFB3B3', // 연한 빨강
    '#FFE699', // 연한 노랑
    '#B3E57D', // 연한 초록
    '#99CCFF', // 연한 파랑
    '#CBA3FF', // 연한 보라
    '#FFCC99', // 연한 주황
    '#A0E7E5', // 연한 민트
  ];

  const sortedOrders = [
    ...(getOrdersFranchiseIdOrdersId?.ordersItemDataList || []),
  ];

  // ORD- 항목
  const ordItems = sortedOrders
    .filter((item) => item.sortingNumber?.includes('ORD-'))
    ?.sort((a, b) => {
      const aNum = Number(a.sortingNumber?.split('ORD-')[1]);
      const bNum = Number(b.sortingNumber?.split('ORD-')[1]);
      return aNum - bNum;
    });

  // ORD- 아닌 항목
  const nonOrdItems = sortedOrders.filter(
    (item) => !item.sortingNumber?.includes('ORD-'),
  );

  let lastColor = '';
  const groupedOrdItemsWithColor: {
    item: (typeof ordItems)[0];
    bgColor: string;
  }[] = [];

  for (let i = 0; i < ordItems.length; i += 2) {
    // 색 선택 (이전 색과 다르게)
    let color: string;
    do {
      color = rainbowColors[Math.floor(Math.random() * rainbowColors.length)];
    } while (color === lastColor);

    lastColor = color;

    const pair = ordItems.slice(i, i + 2);
    pair.forEach((item) =>
      groupedOrdItemsWithColor.push({ item, bgColor: color }),
    );
  }
  // 최종 렌더링
  const finalRenderList = [
    ...groupedOrdItemsWithColor,
    ...nonOrdItems.map((item) => ({ item, bgColor: '' })),
  ];

  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <div className="d-flex align-items-start justify-content-between">
          <h3 className="card_heading">주문 내역</h3>
        </div>

        <div className="table_scroll mt-20px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '100px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '180px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '80px' }} />
              <col className="t-auto" />
              <col
                style={{ width: canManageOrderStatus ? '100px' : '160px' }}
              />
              <col
                style={{ width: canManageOrderStatus ? '100px' : '160px' }}
              />
              <col
                style={{ width: canManageOrderStatus ? '100px' : '160px' }}
              />
              <col style={{ width: '100px' }} />
              {canManageOrderStatus && <col style={{ width: '100px' }} />}
            </colgroup>
            <thead>
              <tr>
                <th>일련번호</th>
                <th>상품코드</th>
                <th>제조사</th>
                <th>분류</th>
                <th>종류</th>
                <th>상품명</th>
                {canManageOrderStatus && (
                  <>
                    <th>주문수량</th>
                    <th>주문서 보기</th>
                    <th>접수</th>
                    <th>보류</th>
                    <th>취소</th>
                  </>
                )}
                {!canManageOrderStatus && (
                  <>
                    {jwt?.role !== '3' && <th>단가</th>}
                    <th>주문수량</th>
                    <th>구매 금액(원)</th>
                    <th>주문서 보기</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {finalRenderList.length > 0 ? (
                finalRenderList
                  .filter((item) => {
                    if (!jwt?.manufacturerIds) return true;

                    const list =
                      jwt?.manufacturerIds.split(',').map(Number) || [];

                    return list.includes(item.item.manufacturerId);
                  })
                  .map(({ item, bgColor }) => (
                    <tr key={item.ordersId}>
                      <td
                        className="text-center"
                        style={{ backgroundColor: bgColor || undefined }}
                      >
                        {item.sortingNumber ? item.sortingNumber : '-'}
                      </td>
                      <td className="text-center">
                        {item.productCode ? item.productCode : '-'}
                      </td>
                      <td className="text-center">
                        {item.manufacturerName ? item.manufacturerName : '-'}
                      </td>
                      <td className="text-center">
                        {item.categoryName ? item.categoryName : '-'}
                      </td>
                      <td className="text-center">
                        {item.hearingAidTypeKor ? item.hearingAidTypeKor : '-'}
                      </td>
                      <td>{item.productName ? item.productName : '-'}</td>
                      {!canManageOrderStatus && jwt?.role !== '3' && (
                        <td className="text-end">
                          <DisplayNumber
                            value={
                              item.purchaseUnitPrice + item.hearingAidRoyalty
                            }
                          />
                        </td>
                      )}
                      <td className="text-end">
                        <DisplayNumber value={item.quantity} />
                      </td>
                      {!canManageOrderStatus && jwt?.role !== '3' && (
                        <td className="text-end">
                          <DisplayNumber value={item.purchaseTotalPrice} />
                        </td>
                      )}
                      <td className="text-center">
                        {item.isPresentDocument ? (
                          <span
                            className="pill_status color-5 pointer"
                            onClick={() =>
                              handleDetail(
                                item.ordersId,
                                item.ordersItemId,
                                item.hearingAidTypeKor,
                                item.categoryName,
                              )
                            }
                          >
                            상세보기
                          </span>
                        ) : (
                          '-'
                        )}
                      </td>
                      {/* 제조사용 상태 관리 컬럼 */}
                      {canManageOrderStatus && (
                        <>
                          {/* 접수 컬럼 */}
                          <td className="text-center">
                            {(() => {
                              const latestStatus = getLatestStatus(item);
                              if (latestStatus?.type === 'processed') {
                                return (
                                  <span className="text-success f-medium">
                                    {formatStatusWithProcessedBy(
                                      item.processedAt,
                                      item.userId,
                                    )}
                                  </span>
                                );
                              }
                              // 취소된 상품은 접수 버튼 비활성화
                              const isCanceled =
                                latestStatus?.type === 'canceled';
                              return (
                                <button
                                  className="btn pill-color-1 w-54px h-30px btn_sm m-auto"
                                  onClick={() =>
                                    handleStatusChange(
                                      item.ordersItemId,
                                      'processed',
                                    )
                                  }
                                  disabled={isPending || isCanceled}
                                >
                                  접수
                                </button>
                              );
                            })()}
                          </td>

                          {/* 보류 컬럼 */}
                          <td className="text-center">
                            {(() => {
                              const latestStatus = getLatestStatus(item);
                              if (latestStatus?.type === 'hold') {
                                return (
                                  <span className="text-warning f-medium">
                                    {formatStatusWithProcessedBy(
                                      item.holdAt,
                                      item.userId,
                                    )}
                                  </span>
                                );
                              }
                              // 취소된 상품은 보류 버튼 비활성화
                              const isCanceled =
                                latestStatus?.type === 'canceled';
                              return (
                                <button
                                  className="btn pill-color-7 w-54px h-30px btn_sm m-auto"
                                  onClick={() =>
                                    handleStatusChange(
                                      item.ordersItemId,
                                      'hold',
                                    )
                                  }
                                  disabled={isPending || isCanceled}
                                >
                                  보류
                                </button>
                              );
                            })()}
                          </td>

                          {/* 취소 컬럼 */}
                          <td className="text-center">
                            {(() => {
                              const latestStatus = getLatestStatus(item);
                              if (latestStatus?.type === 'canceled') {
                                return (
                                  <span className="text-danger f-medium">
                                    {formatStatusWithProcessedBy(
                                      item.canceledAt,
                                      item.userId,
                                    )}
                                  </span>
                                );
                              }
                              // 본부(role=1)는 시간 제한 없이 취소 가능
                              const canCancel =
                                jwt?.role === '1' ? true : isWithin24Hours();
                              return (
                                <button
                                  className="btn pill-color-3 w-54px h-30px btn_sm m-auto"
                                  onClick={() =>
                                    handleStatusChange(
                                      item.ordersItemId,
                                      'canceled',
                                    )
                                  }
                                  disabled={isPending || !canCancel}
                                >
                                  취소
                                </button>
                              );
                            })()}
                          </td>
                        </>
                      )}
                    </tr>
                  ))
              ) : (
                <EmptyTr />
              )}
              <tr className="sum">
                <td
                  className="text-center f-semibold"
                  colSpan={canManageOrderStatus ? 7 : 8}
                >
                  합계
                </td>
                <td className="text-end f-medium">
                  <DisplayNumber value={sumQuantity} />
                </td>
                {/* <td className="text-end f-medium">
                  {jwt?.role !== '3' ? (
                    <DisplayNumber value={sumPrice} />
                  ) : (
                    '열람 권한 없음'
                  )}
                </td>
                <td className="text-end f-medium"></td> */}
                {canManageOrderStatus ? (
                  <td className="text-end f-medium" colSpan={4}>
                    <></>
                  </td>
                ) : (
                  <>
                    <td className="text-end f-medium">
                      {jwt?.role !== '3' ? (
                        <DisplayNumber value={sumPrice} />
                      ) : (
                        '열람 권한 없음'
                      )}
                    </td>
                    <td className="text-end f-medium"></td>
                  </>
                )}
              </tr>
            </tbody>
          </table>
        </div>

        {canManageOrderStatus && (
          <div className="flex-center-between mt-20px">
            <button
              className="btn btn-light w-90px btn_md"
              onClick={handleList}
            >
              목록
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
