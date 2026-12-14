import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import { GetOrdersFranchiseIdOrdersIdForm } from '../../interface/management_detail';
import { useModal } from '../../../../common/hooks/useModal';
import InnerEarModal from '../../mod/InnerEarModal';
import EarMoldModal from '../../mod/EarMoldModal';
import EmptyTr from '../../../../common/component/EmptyTr';
import OpenEarModal from '../../mod/OpenEarModal';
import React from 'react';

const OrderHistory = ({
  getOrdersFranchiseIdOrdersId,
}: {
  getOrdersFranchiseIdOrdersId: GetOrdersFranchiseIdOrdersIdForm;
}) => {
  const { handleModal } = useModal();
  const sumQuantity = getOrdersFranchiseIdOrdersId?.ordersItemDataList?.reduce(
    (acc, cur) => acc + cur.quantity,
    0,
  );
  const sumPrice = getOrdersFranchiseIdOrdersId?.ordersItemDataList?.reduce(
    (acc, cur) => acc + cur.purchaseTotalPrice,
    0,
  );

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
          <h3 className="card_heading mb-20px">주문 내역</h3>
        </div>

        {/* <div className="table_scroll mt-20px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '100px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '180px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '80px' }} />
              <col className="t-auto" />
              <col style={{ width: '80px' }} />
              <col style={{ width: '160px' }} />
              <col style={{ width: '160px' }} />
              <col style={{ width: '160px' }} />
              <col style={{ width: '100px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>일련번호</th>
                <th>상품코드</th>
                <th>제조사</th>
                <th>분류</th>
                <th>종류</th>
                <th>상품명</th>
                <th>방향</th>
                <th>단가</th>
                <th>주문수량</th>
                <th>구매 금액(원)</th>
                <th>주문서 보기</th>
              </tr>
            </thead>
            <tbody>
              {finalRenderList.length > 0 ? (
                finalRenderList.map(({ item, bgColor }) => (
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
                    <td className="text-center">
                      {item.earSide ? item.earSide : '-'}
                    </td>
                    <td className="text-end">
                      <DisplayNumber value={item.purchaseUnitPrice} />
                    </td>
                    <td className="text-end">
                      <DisplayNumber value={item.quantity} />
                    </td>
                    <td className="text-end">
                      <DisplayNumber value={item.purchaseTotalPrice} />
                    </td>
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
                  </tr>
                ))
              ) : (
                <EmptyTr />
              )}
              <tr className="sum">
                <td className="text-center f-semibold" colSpan={8}>
                  합계
                </td>
                <td className="text-center f-medium">
                  <DisplayNumber value={sumQuantity} />
                </td>
                <td className="text-end f-medium">
                  <DisplayNumber value={sumPrice} />
                </td>
                <td className="text-end f-medium"></td>
              </tr>
            </tbody>
          </table>
        </div> */}

        <table className="table table-bordered my_table mw-unset m-0 my_mobile_table">
          <colgroup>
            <col style={{ width: '33.3%' }} />
            <col />
          </colgroup>
          <tbody className="border-11n">
            {finalRenderList.length > 0 ? (
              finalRenderList.map(({ item, bgColor }) => (
                <React.Fragment key={item.ordersId}>
                  <tr>
                    <th>일련번호</th>
                    <td
                      className="p-5px"
                      style={{ backgroundColor: bgColor || undefined }}
                    >
                      {item.sortingNumber ? item.sortingNumber : '-'}
                    </td>
                  </tr>
                  <tr>
                    <th>상품코드</th>
                    <td className="p-5px">
                      {item.productCode ? item.productCode : '-'}
                    </td>
                  </tr>
                  <tr>
                    <th>제조사</th>
                    <td className="p-5px">
                      {item.manufacturerName ? item.manufacturerName : '-'}
                    </td>
                  </tr>
                  <tr>
                    <th>분류</th>
                    <td className="p-5px">
                      {item.categoryName ? item.categoryName : '-'}
                    </td>
                  </tr>
                  <tr>
                    <th>종류</th>
                    <td className="p-5px">
                      {item.hearingAidTypeKor ? item.hearingAidTypeKor : '-'}
                    </td>
                  </tr>
                  <tr>
                    <th>상품명</th>
                    <td className="p-5px">
                      {item.productName ? item.productName : '-'}
                    </td>
                  </tr>
                  <tr>
                    <th>방향</th>
                    <td className="p-5px">
                      {item.earSide ? item.earSide : '-'}
                    </td>
                  </tr>
                  <tr>
                    <th>단가</th>
                    <td className="p-5px">
                      <DisplayNumber value={item.purchaseUnitPrice} />
                    </td>
                  </tr>
                  <tr>
                    <th>주문수량</th>
                    <td className="p-5px">
                      <DisplayNumber value={item.quantity} />
                    </td>
                  </tr>
                  <tr>
                    <th>구매 금액(원)</th>
                    <td className="p-5px">
                      <DisplayNumber value={item.purchaseTotalPrice} />
                    </td>
                  </tr>
                  <tr>
                    <th>주문서 보기</th>
                    <td className="p-5px">
                      {item.isPresentDocument ? (
                        <span
                          className="pill_status color-5 pointer h-30px"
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
                  </tr>
                </React.Fragment>
              ))
            ) : (
              <EmptyTr />
            )}
            <tr className="mobile-sum">
              <th className="f-semibold b-color1">합계</th>
              <td className="b-color1"></td>
            </tr>
            <tr className="mobile-sum">
              <th className="b-color1">주문수량</th>
              <td className="b-color1">
                <DisplayNumber value={sumQuantity} />
              </td>
            </tr>
            <tr className="mobile-sum">
              <th className="b-color1">구매 금액(원)</th>
              <td className="b-color1">
                <DisplayNumber value={sumPrice} />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderHistory;
