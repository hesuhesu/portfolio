import {
  ProductManagementDetailIncomingListMapType,
  ProductManagementDetailSubInfoSearchParamType,
} from '../../interface/detail';
import PaginationSub from '../../../../../common/component/pagination/PaginationSub';
import EmptyTr from '../../../../../common/component/EmptyTr';

interface Props {
  productIncomingListMap: ProductManagementDetailIncomingListMapType;
  incomingListSearchParam: ProductManagementDetailSubInfoSearchParamType;
  setIncomingListSearchParam: React.Dispatch<
    React.SetStateAction<ProductManagementDetailSubInfoSearchParamType>
  >;
}

export default function Incoming({
  productIncomingListMap,
  incomingListSearchParam,
  setIncomingListSearchParam,
}: Props) {
  const productIncomingList = productIncomingListMap.list;
  const totalCount = productIncomingListMap.totalCount;

  return (
    <div className="card mycard">
      <div className="card-body">
        <div className="d-flex align-items-start justify-content-between mb-20px">
          <h3 className="card_heading">입고 현황</h3>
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
                <th>입고일</th>
                <th>입고상태</th>
                <th>재고상태</th>
              </tr>
            </thead>
            <tbody>
              {productIncomingList.length === 0 ? (
                <EmptyTr />
              ) : (
                productIncomingList.map((el) => (
                  <tr>
                    <td className="text-center">{el.serialNumber}</td>
                    <td className="text-center">{el.incomingDate}</td>
                    <td className="text-center">{el.inventoryStatusName}</td>
                    <td className="text-center">{el.outState}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <PaginationSub
          totalCount={totalCount}
          currentPage={incomingListSearchParam.pageNo}
          onChangeCallback={(i) =>
            setIncomingListSearchParam({
              ...incomingListSearchParam,
              pageNo: i,
            })
          }
        />
      </div>
    </div>
  );
}
