import { useAtomValue } from 'jotai';
import EmptyTr from '../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import {
  franchiseIdAtom,
  franchiseHearingAidRoyaltyAtom,
  jwtInfo,
} from '../../../../common/state';
import {
  defaultOrdersItemDocumentReq,
  defaultOrdersItemReq,
  OrdersItemReq,
  PostOrdersApiForm1,
  PresaleItem,
  isPresaleOrderItem,
} from '../../interface/register';
import { useDeleteOrdersFranchiseIdOrdersId } from '../hooks/useDeleteOrdersFranchiseIdOrdersId';
import { useOrderCalculations } from '../hooks/useOrderCalculations';
import { useOrderDraftManagement } from '../hooks/useOrderDraftManagement';
import { useOrderManagement } from '../hooks/useOrderManagement';
import { useOrderModalHandlers } from '../hooks/useOrderModalHandlers';
import { useOrderPaymentFlow } from '../hooks/useOrderPaymentFlow';
import { useState } from 'react';
import { useEffect, useRef } from 'react';
import PreSaleSelectModalBody from './PreSaleSelectModalBody';
import { useGetExperiencePresaleList } from '../hooks/useGetExperiencePresaleList';
import { useGetPresaleList } from '../hooks/useGetPresaleList';

const OrderList = ({
  basicInfo,
  setBasicInfo,
  orderList,
  setOrderList,
  /** false: 임시저장 복원 여부 모달이 먼저 처리될 때까지 선결제 알림 대기 */
  draftFlowReady = true,
}: {
  basicInfo: PostOrdersApiForm1;
  setBasicInfo: React.Dispatch<React.SetStateAction<PostOrdersApiForm1>>;
  orderList: OrdersItemReq[];
  setOrderList: React.Dispatch<React.SetStateAction<OrdersItemReq[]>>;
  draftFlowReady?: boolean;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { mutate: deleteOrdersFranchiseIdOrdersId } =
    useDeleteOrdersFranchiseIdOrdersId();
  const franchiseHearingAidRoyalty = useAtomValue(
    franchiseHearingAidRoyaltyAtom,
  );

  const { handleProductAdd, handleWriteOrModify } = useOrderModalHandlers();
  const { handleDeleteItem, handleQuantityChange } = useOrderManagement();
  const { handleTempSave } = useOrderDraftManagement(
    basicInfo?.franchiseId || 0,
    null,
    () => {},
    () => {},
    false,
  );
  const { handlePayment } = useOrderPaymentFlow();
  const { totalQuantity, totalPrice } = useOrderCalculations(orderList);
  const {
    data: presaleData,
    isFetchedAfterMount: isPresaleFetchedAfterMount,
    isFetching: isPresaleFetching,
  } = useGetPresaleList({
    franchiseId,
    page: 1,
    size: 10,
  });
  const {
    data: experiencePresaleData,
    isFetchedAfterMount: isExperiencePresaleFetchedAfterMount,
    isFetching: isExperiencePresaleFetching,
  } = useGetExperiencePresaleList({
    franchiseId,
    page: 1,
    size: 10,
  });

  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const lastCheckedPresaleFranchiseIdRef = useRef<number | null>(null);

  // 시리얼번호 생성기 (string 형식)
  const generateSerialNumber = (list: OrdersItemReq[]): string => {
    const existingSerials = list
      .map((o) => o.sortingNumber)
      .filter((sn): sn is string => !!sn);

    if (existingSerials.length === 0) return 'ORD-1';

    const maxNumber = Math.max(
      ...existingSerials.map((sn) => Number(sn.replace('ORD-', ''))),
    );

    return `ORD-${maxNumber + 1}`;
  };

  // 행 클릭으로 선택/해제
  const toggleRowSelection = (index: number) => {
    setSelectedRows((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  // 시리얼번호 부여
  const handleAssignSerial = () => {
    // ✅ 선택된 행 중 이미 시리얼번호가 있는 항목이 있는지 검사
    const hasSerialAlready = selectedRows?.some(
      (i) => !!orderList[i].sortingNumber,
    );
    if (hasSerialAlready) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '이미 시리얼번호가 부여된 항목이 포함되어 있습니다.',
        type: 'error',
      });
      return;
    }

    if (selectedRows.length === 2) {
      const [firstIndex, secondIndex] = selectedRows;
      const first = orderList[firstIndex];
      const second = orderList[secondIndex];

      if (
        first.manufacturerName !== second.manufacturerName ||
        first.productCategoryName !== second.productCategoryName ||
        first.productName !== second.productName
      ) {
        handleModal({
          isOpen: true,
          title: '오류',
          contents: '시리얼번호는 동일한 제품끼리만 부여할 수 있습니다.',
          type: 'error',
        });
        return;
      }
    } else {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '시리얼번호는 2개 단위로 부여할 수 있습니다.',
        type: 'error',
      });
      return;
    }

    let newList = [...orderList];
    let rows = [...selectedRows];

    while (rows.length > 0) {
      const [first, second, ...rest] = rows;
      const newSerial = generateSerialNumber(newList);

      newList[first] = { ...newList[first], sortingNumber: newSerial };
      newList[second] = { ...newList[second], sortingNumber: newSerial };

      rows = rest;
    }

    // 시리얼번호 있는 애들 먼저 앞으로
    newList.sort((a, b) => {
      if (a.sortingNumber && !b.sortingNumber) return -1;
      if (!a.sortingNumber && b.sortingNumber) return 1;
      return 0;
    });

    setOrderList(newList);
    setSelectedRows([]);
  };

  // 선결제상품 다중 선택 핸들러
  const handlePresaleSelect = (presaleItems: PresaleItem[]) => {
    const newItems: OrdersItemReq[] = presaleItems.map((item) => ({
      ...defaultOrdersItemReq,
      productId: item.productId,
      productCode: item.productCode,
      productName: item.productName,
      categoryId: item.productCategoryId,
      hearingAidTypeKor: item.hearingAidTypeKor,
      manufacturerName: item.manufacturerName,
      manufacturerId: item.manufacturerId,
      productCategoryName: item.productCategoryName,
      ordersItemDocumentReq:
        item.productCategoryName === '보청기' ||
        item.productCategoryName === '이어몰드'
          ? {
              ...defaultOrdersItemDocumentReq,
              productNameRight: item.productName,
              productNameLeft: item.productName,
              orderType: item.hearingAidTypeKor || '',
              customerName: item.customerName, // 선결제 고객명 설정
            }
          : null,
      earSide: item.side,
      hearingAidRoyalty:
        franchiseHearingAidRoyalty.hearingAidRoyaltyAccept &&
        item.productCategoryId == 1 &&
        item.platformName.trim().toLowerCase() !== 'trial'
          ? Math.round(franchiseHearingAidRoyalty.hearingAidRoyalty * 1.1)
          : 0,
      purchaseUnitPrice: item.productPrice, // 실제 상품 가격 사용
      purchaseTotalPrice: item.productPrice,
      quantity: 1,
      isOrderDocumentNeeded: item.isOrderDocumentNeeded,
      stockQuantity: 0,
      count: 0,
      sortingNumber: '',
      productIndex: orderList.length,
      ordersState: '접수',
      saleDetailId: item.presaleType === 'SALE' ? item.saleDetailId : undefined,
      experienceDetailId:
        item.presaleType === 'EXPERIENCE' ? item.experienceDetailId : undefined,
    }));

    // 기본정보의 고객명이 비어있으면 첫 번째 선결제 상품의 고객명으로 설정
    if (!basicInfo.userName && presaleItems.length > 0) {
      setBasicInfo((prev) => ({
        ...prev,
        userName: presaleItems[0].customerName,
      }));
    }

    setOrderList((prev) => [
      ...prev,
      ...newItems.map((item, index) => ({
        ...item,
        productIndex: prev.length + index,
      })),
    ]);
  };

  // 선결제상품 모달 열기
  const openPresaleModal = () => {
    handleModal({
      isOpen: true,
      title: '선결제상품 선택',
      modalSize: 'xl',
      className: 'my_modal w1200px',
      type: '',
      contents: (
        <PreSaleSelectModalBody
          setSelectMultiple={handlePresaleSelect}
          orderList={orderList}
        />
      ),
    });
  };

  useEffect(() => {
    // 임시저장 복원 모달이 먼저 뜨고 닫힌 뒤에만 선결제 알림 (전역 모달이 서로 덮지 않도록)
    if (!draftFlowReady) {
      return;
    }
    // 캐시 값으로 먼저 뜨는 오탐 방지: 현재 마운트에서 서버 fetch가 끝난 뒤에만 판단
    if (!franchiseId || !isPresaleFetchedAfterMount || isPresaleFetching) {
      return;
    }
    if (!isExperiencePresaleFetchedAfterMount || isExperiencePresaleFetching) {
      return;
    }

    if (lastCheckedPresaleFranchiseIdRef.current === franchiseId) {
      return;
    }
    lastCheckedPresaleFranchiseIdRef.current = franchiseId;

    if (
      (presaleData?.data?.length ?? 0) === 0 &&
      (experiencePresaleData?.data?.length ?? 0) === 0
    ) {
      return;
    }

    handleModal({
      isOpen: true,
      title: '확인',
      contents: '미 주문된 선결제 건이 있습니다. 주문하시겠습니까?',
      type: 'warning',
      callback: () => {
        window.setTimeout(() => {
          openPresaleModal();
        }, 0);
      },
    });
  }, [
    draftFlowReady,
    franchiseId,
    isPresaleFetchedAfterMount,
    isPresaleFetching,
    presaleData,
    isExperiencePresaleFetchedAfterMount,
    isExperiencePresaleFetching,
    experiencePresaleData,
  ]);

  // 시리얼번호 제거
  const handleRemoveSerial = (serial: string) => {
    handleModal({
      isOpen: true,
      title: '시리얼번호 제거',
      contents: `시리얼번호 ${serial} 를(을) 제거하시겠습니까?`,
      type: 'warning',
      callback: () => {
        let newList = orderList.map((o) =>
          o.sortingNumber === serial ? { ...o, sortingNumber: '' } : o,
        );

        newList.sort((a, b) => {
          if (a.sortingNumber && !b.sortingNumber) return -1;
          if (!a.sortingNumber && b.sortingNumber) return 1;
          return 0;
        });

        setOrderList(newList);
        setSelectedRows([]);
      },
    });
  };

  const handleCancel = () => {
    if (orderList.length > 0) {
      handleModal({
        isOpen: true,
        title: '주문 취소',
        contents: '주문 작성을 취소하시겠습니까?',
        type: 'warning',
        callback: () => goToNavigation('order/management', {}, true),
      });
      return;
    }
    goToNavigation('order/management', {}, true);
  };

  // 결제 모달 취소 시 주문 삭제 콜백
  const handleDeleteOrder = (franchiseId: number, ordersId: number) => {
    deleteOrdersFranchiseIdOrdersId({ franchiseId, ordersId });
  };

  const handlePaymentWrapper = () => {
    handlePayment(basicInfo, orderList, totalPrice, handleDeleteOrder);
  };

  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <div className="d-flex align-items-center justify-content-between">
          <h3 className="card_heading">주문 내역</h3>
          <div
            className="warning_box d-flex align-items-center"
            style={{ marginRight: '20px', left: '-20px' }}
          >
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/img_pop01.svg'}
              alt=""
            />
            <span>3시 이후 주문 건의 경우 당일 출고가 어려울 수 있습니다.</span>
          </div>
        </div>
        <div className="table_scroll mt-20px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '120px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />
              <col className="t_auto" />
              <col style={{ width: '126px' }} />
              <col style={{ minWidth: '120px', width: '120px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '80px' }} />
              <col style={{ width: '80px' }} />
            </colgroup>

            <thead>
              <tr>
                <th>일련코드</th>
                <th>제조사</th>
                <th>분류</th>
                <th>종류</th>
                <th>상품명</th>
                <th>단가</th>
                <th>주문수량</th>
                <th>구매 금액(원)</th>
                <th>현 재고</th>
                <th>주문서 작성</th>
                <th>삭제</th>
              </tr>
            </thead>
            <tbody>
              {orderList?.length > 0 ? (
                orderList.map((item: OrdersItemReq, index: number) => {
                  const isSelected = selectedRows.includes(index);

                  // 같은 시리얼번호를 가진 다른 인덱스 찾기
                  const pairIndexes = orderList
                    .map((o, i) =>
                      o.sortingNumber === item.sortingNumber ? i : -1,
                    )
                    .filter((i) => i !== -1);

                  let borderStyle: React.CSSProperties = {};
                  if (item.sortingNumber && pairIndexes.length === 2) {
                    if (index === pairIndexes[0]) {
                      borderStyle = {
                        borderTop: '3px solid #1c2e5e',
                        borderLeft: '3px solid #1c2e5e',
                        borderRight: '3px solid #1c2e5e',
                      };
                    } else if (index === pairIndexes[1]) {
                      borderStyle = {
                        borderBottom: '3px solid #1c2e5e',
                        borderLeft: '3px solid #1c2e5e',
                        borderRight: '3px solid #1c2e5e',
                      };
                    }
                  }

                  return (
                    <tr
                      key={index}
                      className={isSelected ? 'grey' : ''}
                      onClick={() => {
                        if (item.sortingNumber) {
                          handleRemoveSerial(item.sortingNumber);
                          return;
                        }
                        toggleRowSelection(index);
                      }}
                      style={{
                        cursor: 'pointer',
                        ...borderStyle,
                      }}
                    >
                      <td
                        className="text-center"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (item.sortingNumber) {
                            handleRemoveSerial(item.sortingNumber);
                          }
                        }}
                        style={{
                          cursor: item.sortingNumber ? 'pointer' : 'default',
                        }}
                      >
                        {item.sortingNumber || '-'}
                      </td>
                      {/* <td className="text-center">{item.productCode}</td> */}
                      <td className="text-center">{item.manufacturerName}</td>
                      <td className="text-center">
                        {item.productCategoryName}
                      </td>
                      <td className="text-center">{item.hearingAidTypeKor}</td>
                      <td>{item.productName}</td>
                      <td className="text-end">
                        {jwt?.role !== '3' && (
                          <span>
                            <DisplayNumber
                              value={
                                item.purchaseUnitPrice +
                                (item.hearingAidRoyalty ?? 0)
                              }
                            />
                            원
                          </span>
                        )}
                      </td>
                      <td>
                        <div className="input-group input_controller">
                          <span
                            className="input-group-text"
                            onClick={(e) => {
                              e.stopPropagation();

                              handleQuantityChange(setOrderList, index, -1, {
                                isPrevent: isPresaleOrderItem(item),
                                preventMessage:
                                  '선결제상품은 수량을 변경할 수 없습니다.\n추가 수량이 필요하면 [상품추가] 버튼을 이용해주세요.',
                              });
                            }}
                            style={{
                              cursor: isPresaleOrderItem(item)
                                ? 'not-allowed'
                                : 'pointer',
                              opacity: isPresaleOrderItem(item) ? 0.5 : 1,
                            }}
                          >
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/icon_minus.svg'
                              }
                              alt="감소"
                            />
                          </span>
                          <input
                            type="text"
                            className="form-control"
                            value={item.quantity}
                            readOnly
                          />
                          <span
                            className="input-group-text"
                            onClick={(e) => {
                              e.stopPropagation();

                              handleQuantityChange(setOrderList, index, 1, {
                                isPrevent: isPresaleOrderItem(item),
                                preventMessage:
                                  '선결제상품은 수량을 변경할 수 없습니다.\n추가 수량이 필요하면 [상품추가] 버튼을 이용해주세요.',
                              });
                            }}
                            style={{
                              cursor: isPresaleOrderItem(item)
                                ? 'not-allowed'
                                : 'pointer',
                              opacity: isPresaleOrderItem(item) ? 0.5 : 1,
                            }}
                          >
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/icon_plus.svg'
                              }
                              alt="증가"
                            />
                          </span>
                        </div>
                      </td>

                      <td className="text-end">
                        {jwt?.role !== '3' && (
                          <span>
                            <DisplayNumber
                              value={
                                item.purchaseTotalPrice +
                                item.quantity * (item.hearingAidRoyalty ?? 0)
                              }
                            />
                            원
                          </span>
                        )}
                      </td>
                      <td className="text-center">{item.stockQuantity}</td>
                      <td className="text-center">
                        {item.ordersItemDocumentReq ? (
                          <button
                            className="btn btn-primary color-3 w-54px btn_xs m-auto"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleWriteOrModify(
                                item?.ordersItemDocumentReq?.orderType ?? '',
                                item,
                                index,
                                setOrderList,
                                item.quantity,
                                (delta: number) =>
                                  handleQuantityChange(
                                    setOrderList,
                                    index,
                                    delta,
                                    {
                                      isPrevent: isPresaleOrderItem(item),
                                      preventMessage:
                                        '선결제상품은 수량을 변경할 수 없습니다.\n추가 수량이 필요하면 [상품추가] 버튼을 이용해주세요.',
                                    },
                                  ),
                              );
                            }}
                          >
                            작성
                          </button>
                        ) : (
                          '-'
                        )}
                      </td>
                      <td className="text-center">
                        <button
                          className="btn btn-danger w-60px btn_sm m-auto"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteItem(
                              setOrderList,
                              setSelectedRows,
                              index,
                            );
                          }}
                        >
                          삭제
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <EmptyTr msg={'주문에 추가한 데이터가 없습니다.'} />
              )}
              <tr className="sum">
                <td className="text-center f-semibold" colSpan={6}>
                  합계
                </td>
                <td className="text-center f-medium">
                  <DisplayNumber value={totalQuantity} />
                </td>
                <td className="text-end f-medium">
                  {jwt?.role !== '3' && (
                    <span>
                      <DisplayNumber value={totalPrice} />원
                    </span>
                  )}
                </td>
                <td className="text-center f-medium" colSpan={3}></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="d-flex align-items-center justify-content-between mt-20px">
          <div className="d-flex gap-2">
            <button
              className="btn btn-light color-3 px-0 prod_add_btn"
              onClick={() =>
                handleProductAdd(basicInfo, orderList, setOrderList)
              }
            >
              상품 추가
            </button>
            <button
              className="btn btn-outline-success px-3"
              onClick={openPresaleModal}
            >
              선결제상품
            </button>
          </div>
          <div className="d-flex  align-items-center">
            <button
              className="btn btn-danger color-2 w-120px btn_md me-5px"
              onClick={handleAssignSerial}
              disabled={selectedRows.length === 0}
            >
              시리얼번호 부여
            </button>
            <button
              className="btn btn-secondary color-2 w-90px btn_md me-5px"
              onClick={() => handleTempSave(basicInfo, orderList)}
            >
              임시저장
            </button>
            <button
              className="btn btn-primary color-3 w-90px btn_md"
              onClick={handlePaymentWrapper}
            >
              결제
            </button>
            <button
              className="btn btn-light color-4 w-90px btn_md ms-5px"
              onClick={handleCancel}
            >
              취소
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderList;
