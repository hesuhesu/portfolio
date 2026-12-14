import {
  ProductManagementDetailSaleListMapType,
  ProductManagementDetailSubInfoSearchParamType,
} from '../../interface/detail';
import EmptyTr from '../../../../../common/component/EmptyTr';
import dayjs from 'dayjs';
import PaginationSub from '../../../../../common/component/pagination/PaginationSub';
import React from 'react';

interface Props {
  productSaleListMap: ProductManagementDetailSaleListMapType;
  saleListSearchParam: ProductManagementDetailSubInfoSearchParamType;
  setSaleListSearchParam: React.Dispatch<
    React.SetStateAction<ProductManagementDetailSubInfoSearchParamType>
  >;
}

export default function Sales({
  productSaleListMap,
  saleListSearchParam,
  setSaleListSearchParam,
}: Props) {
  const productSaleList = productSaleListMap.list;
  const totalCount = productSaleListMap.totalCount;

  const getSaleStatusName = (
    delivered: boolean | undefined | null,
    saleStatus: string | undefined | null,
  ) => {
    if (delivered) {
      return '인도 완료';
    }

    let subText = '';

    switch (saleStatus) {
      case 'PENDING':
        subText = '결제 전';
        break;
      case 'INPROGRESS':
        subText = '결제 중';
        break;
      case 'PAID':
        subText = '결제 완료';
        break;
      case 'CANCELED':
        subText = '판매 취소';
        break;
    }

    return subText;
  };

  return (
    <div className="card mycard">
      <div className="card-body">
        <div className="d-flex align-items-start justify-content-between mb-20px">
          <h3 className="card_heading">판매 현황</h3>
        </div>
        <div className="table_stats">
          검색 결과 <span>{totalCount}</span>건
        </div>
        <div className="table_scroll mb-20px">
          <table className="table table-bordered my_table mw-unset">
            <colgroup>
              <col style={{ width: '25%' }} />
              <col style={{ width: '25%' }} />
              <col style={{ width: '25%' }} />
              <col style={{ width: '25%' }} />
            </colgroup>
            <thead>
              <tr>
                <th>시리얼번호</th>
                <th>판매일</th>
                <th>상태</th>
                <th>고객명</th>
              </tr>
            </thead>
            <tbody>
              {productSaleList.length === 0 ? (
                <EmptyTr />
              ) : (
                productSaleList.map((el) => (
                  <tr>
                    <td className="text-center">{el.serialNumber}</td>
                    <td className="text-center">
                      {dayjs(el.saleDate).isValid() &&
                        dayjs(el.saleDate).format('YYYY-MM-DD')}
                    </td>
                    <td className="text-center">
                      {getSaleStatusName(el.delivered, el.saleStatus)}
                    </td>
                    <td className="text-center">
                      {el.customerAlias || el.customerName}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <PaginationSub
          totalCount={totalCount}
          currentPage={saleListSearchParam.pageNo}
          onChangeCallback={(i) =>
            setSaleListSearchParam({
              ...saleListSearchParam,
              pageNo: i,
            })
          }
        />
      </div>
    </div>
  );
}
