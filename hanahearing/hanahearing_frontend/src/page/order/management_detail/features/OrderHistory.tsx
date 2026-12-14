import dayjs from 'dayjs';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import { GetOrdersFranchiseIdOrdersIdForm } from '../../interface/management_detail';
import { useModal } from '../../../../common/hooks/useModal';
import InnerEarModal from '../../mod/InnerEarModal';
import EarMoldModal from '../../mod/EarMoldModal';
import OpenEarModal from '../../mod/OpenEarModal';
import EmptyTr from '../../../../common/component/EmptyTr';
import { jwtInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import { ReturnDdayBadge } from '../../../product/management/list/features/modal/features/ReturnDdayBadge';

const OrderHistory = ({
  getOrdersFranchiseIdOrdersId,
}: {
  getOrdersFranchiseIdOrdersId: GetOrdersFranchiseIdOrdersIdForm;
}) => {
  const jwt = useAtomValue(jwtInfo);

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
  };

  const handleShowCancelReason = (cancelReason: string) => {
    handleModal({
      isOpen: true,
      type: 'alert',
      className: 'my_modal',
      title: '취소사유',
      contents: cancelReason,
    });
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

  const groupedOrdItemsWithColor: {
    item: (typeof ordItems)[0];
    bgColor: string;
  }[] = [];

  for (let i = 0; i < ordItems.length; i += 2) {
    const pairIndex = i / 2;
    const color = rainbowColors[pairIndex % rainbowColors.length];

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
              <col style={{ width: '180px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '80px' }} />
              <col className="t-auto" />
              {jwt?.role !== '3' && <col style={{ width: '160px' }} />}
              <col style={{ width: '160px' }} />
              {jwt?.role !== '3' && <col style={{ width: '160px' }} />}
              <col style={{ width: '100px' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>일련번호</th>
                <th>제조사</th>
                <th>분류</th>
                <th>종류</th>
                <th>상품명</th>
                {jwt?.role !== '3' && <th>단가</th>}
                <th>주문수량</th>
                {jwt?.role !== '3' && <th>구매 금액(원)</th>}
                <th>반품D-Day</th>
                <th>주문취소일시</th>
                <th>취소사유</th>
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
                      {item.manufacturerName ? item.manufacturerName : '-'}
                    </td>
                    <td className="text-center">
                      {item.categoryName ? item.categoryName : '-'}
                    </td>
                    <td className="text-center">
                      {item.hearingAidTypeKor ? item.hearingAidTypeKor : '-'}
                    </td>
                    <td>{item.productName ? item.productName : '-'}</td>
                    {jwt?.role !== '3' && (
                      <td className="text-end">
                        {jwt?.role !== '3' ? (
                          <DisplayNumber
                            value={
                              item.purchaseUnitPrice + item.hearingAidRoyalty
                            }
                          />
                        ) : (
                          '열람 권한 없음'
                        )}
                      </td>
                    )}
                    <td className="text-end">
                      <DisplayNumber value={item.quantity} />
                    </td>
                    {jwt?.role !== '3' && (
                      <td className="text-end">
                        {jwt?.role !== '3' ? (
                          <DisplayNumber value={item.purchaseTotalPrice} />
                        ) : (
                          '열람 권한 없음'
                        )}
                      </td>
                    )}
                    <td className="text-center">
                      <ReturnDdayBadge returnDday={item.returnDday} />
                    </td>
                    <td className="text-center">
                      {item.canceledAt
                        ? dayjs(item.canceledAt).format('YYYY-MM-DD HH:mm')
                        : '-'}
                    </td>
                    <td className="text-center">
                      {item.cancelReason ? (
                        <span
                          className="pill_status color-5 pointer"
                          onClick={() =>
                            handleShowCancelReason(item.cancelReason!)
                          }
                        >
                          사유보기
                        </span>
                      ) : (
                        '-'
                      )}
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
                <td
                  className="text-center f-semibold"
                  colSpan={jwt?.role !== '3' ? 6 : 5}
                >
                  합계
                </td>
                <td className="text-end f-medium">
                  <DisplayNumber value={sumQuantity} />
                </td>
                {jwt?.role !== '3' && (
                  <td className="text-end f-medium">
                    {jwt?.role !== '3' ? (
                      <DisplayNumber value={sumPrice} />
                    ) : (
                      '열람 권한 없음'
                    )}
                  </td>
                )}
                <td className="text-end f-medium"></td>
                <td className="text-end f-medium"></td>
                <td className="text-end f-medium"></td>
                <td className="text-end f-medium"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrderHistory;
