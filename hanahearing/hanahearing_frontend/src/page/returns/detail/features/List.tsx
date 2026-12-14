import { ReturnsDetailItemType, ReturnsDetailType } from '../../interface';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useAtomValue } from 'jotai/index';
import { jwtInfo } from '../../../../common/state';
import EmptyTr from '../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import useUpdateReturnsStatus from '../hooks/useUpdateReturnsStatus';
import { useModal } from '../../../../common/hooks/useModal';
import React from 'react';
import { parseReturnsRemark } from '../../utils/returnsRemarkFormat';
import { formatReturnsItemTypeLabel } from '../../utils/returnsItemTypeLabel';
import { ReturnDdayBadge } from '../../../product/management/list/features/modal/features/ReturnDdayBadge';

interface Props {
  detail: ReturnsDetailType;
  itemList: ReturnsDetailItemType[];
}

export default function List({ detail, itemList }: Props) {
  const jwt = useAtomValue(jwtInfo);
  const { goToNavigation } = useGoToNavigation();
  const { handleModal } = useModal();

  // 목록 버튼
  const goToList = () => {
    goToNavigation('returns/management', {}, false);
  };

  // 반품 상태 수정 버튼
  const { mutate: mutateUpdateReturnsStatus } = useUpdateReturnsStatus();
  const btnChangeStatus = (newStatus: number) => {
    handleModal({
      isOpen: true,
      type: 'warning',
      contents:
        (newStatus === 1
          ? '승인'
          : newStatus === 2
            ? '거절'
            : newStatus === 3
              ? '처리'
              : newStatus === 4
                ? '취소'
                : newStatus === 5
                  ? '승인 취소'
                  : '수정') + '하시겠습니까?',
      callback: () =>
        mutateUpdateReturnsStatus({
          returnsIdList: [detail.returnsId],
          newStatus,
        }),
    });
  };

  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <div className="d-flex align-items-center justify-content-between">
          <h3 className="card_heading">R 목록</h3>
        </div>
        <div className="table_scroll mt-20px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '180px' }} />
              <col style={{ width: '25%' }} />
              <col style={{ width: '270px' }} />
              <col style={{ width: '120px' }} />
              {jwt?.role !== '3' && <col style={{ width: '160px' }} />}
              <col style={{ width: '150px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '160px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '200px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>상품코드</th>
                <th>상품명</th>
                <th>시리얼 번호</th>
                <th>종류</th>
                {jwt?.role !== '3' && <th>결제 금액(원)</th>}
                <th>주문일자</th>
                <th>택배사</th>
                <th>송장번호</th>
                <th>반품 D-Day</th>
                <th>비고</th>
              </tr>
            </thead>
            <tbody>
              {itemList.length === 0 ? (
                <EmptyTr />
              ) : (
                <>
                  {itemList.map((item, idx) => {
                    const parsedRemark = parseReturnsRemark(item.remark);

                    return (
                      <tr>
                        <td className="text-center">
                          {item.productData.productCode}
                        </td>
                        <td>{item.productData.productName}</td>
                        <td className="text-center">{item.serialNumber}</td>
                        <td className="text-center">
                          {formatReturnsItemTypeLabel(item.productData)}
                        </td>
                        {jwt?.role !== '3' && (
                          <td className="text-end">
                            <DisplayNumber
                              value={
                                item.ordersItemPurchaseUnitPrice +
                                item.hearingAidRoyalty
                              }
                            />
                          </td>
                        )}
                        <td className="text-center">
                          {item.ordersData?.ordersAt ?? '-'}
                        </td>
                        <td className="text-center">
                          {parsedRemark.courierCompany || '-'}
                        </td>
                        <td className="text-center">
                          {parsedRemark.trackingNumber || '-'}
                        </td>
                        <td className="text-center">
                          <ReturnDdayBadge returnDday={item.returnDday} />
                        </td>
                        <td>{parsedRemark.remarkNote || '-'}</td>
                      </tr>
                    );
                  })}
                  {jwt?.role !== '3' && (
                    <tr className="sum">
                      <td
                        className="text-center"
                        colSpan={4}
                        style={{ fontWeight: '600' }}
                      >
                        {jwt?.role === '1' ? '매출취소 금액' : '매입취소 금액'}
                      </td>
                      <td className="text-end">
                        <DisplayNumber
                          value={itemList.reduce(
                            (acc, cur) =>
                              acc +
                              cur.ordersItemPurchaseUnitPrice +
                              cur.hearingAidRoyalty,
                            0,
                          )}
                        />
                      </td>
                      <td colSpan={5}></td>
                    </tr>
                  )}
                </>
              )}
            </tbody>
          </table>
        </div>

        <div className="row mt-20px">
          <div className="col-4">
            <button className="btn btn-light w-90px btn_md" onClick={goToList}>
              목록
            </button>
          </div>
          <div className="col-4"></div>
          <div className="col-4 d-flex justify-content-end">
            {jwt?.role === '1' && (
              <>
                {detail.returnsStatus === '대기' && (
                  <>
                    <button
                      className="btn btn-success w-90px btn_md"
                      onClick={() => btnChangeStatus(1)}
                    >
                      R 승인
                    </button>
                    <button
                      className="btn btn-danger w-90px btn_md ms-5px"
                      onClick={() => btnChangeStatus(2)}
                    >
                      R 거절
                    </button>
                  </>
                )}
                {detail.returnsStatus === '승인' && (
                  <>
                    <button
                      className="btn btn-danger w-90px btn_md ms-5px"
                      onClick={() => btnChangeStatus(5)}
                    >
                      R 승인 취소
                    </button>
                    <button
                      className="btn btn-light color-4 w-100px btn_md ms-5px"
                      onClick={() => btnChangeStatus(3)}
                    >
                      R 처리 완료
                    </button>
                  </>
                )}
              </>
            )}
            {jwt?.role === '2' && detail.returnsStatus === '대기' && (
              <button
                className="btn btn-light color-4 w-90px btn_md"
                onClick={() => btnChangeStatus(4)}
              >
                R 취소
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
