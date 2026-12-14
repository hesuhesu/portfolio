import EmptyTr from '../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import { formattedYMD } from '../../../../common/utils/formatDay';
import { GetRepairIdForm } from '../../interface/management_detail';

const RepairHistory = ({ getRepairId }: { getRepairId: GetRepairIdForm }) => {
  if (!getRepairId || !getRepairId.hearingAidInfo) {
    return <div className="text-center my-3">데이터가 없습니다.</div>;
  }

  const productDetailData =
    getRepairId.hearingAidInfo.productDetailData?.productDetailData;

  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <div className="d-flex align-items-center justify-content-between">
          <h3 className="card_heading">수리목록</h3>
        </div>
        <div className="table_scroll mt-20px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '70px' }} />
              <col style={{ width: '110px' }} />
              <col style={{ width: '175px' }} />
              <col style={{ width: '20%' }} />
              <col style={{ width: '178px' }} />
              <col style={{ width: '111px' }} />
              <col style={{ width: '178px' }} />
              <col style={{ width: '170px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>분류</th>
                <th>제조사</th>
                <th>제품명</th>
                <th>시리얼 번호</th>
                <th>종류</th>
                <th>수리비용</th>
                <th>인도예정일</th>
              </tr>
            </thead>
            <tbody>
              {productDetailData ? (
                <tr>
                  <td className="text-center">1</td>
                  <td className="text-center">
                    {productDetailData.categoryName ?? '-'}
                  </td>
                  <td className="text-center">
                    {productDetailData.manufacturerName ?? '-'}
                  </td>
                  <td>{productDetailData.productName ?? '-'}</td>
                  <td className="text-center">
                    {productDetailData.serialNumberList ?? '-'}
                  </td>
                  <td className="text-center">
                    {productDetailData.hearingAidTypeKorName ?? '-'}
                  </td>
                  <td className="text-end">
                    <DisplayNumber value={getRepairId.repairPrice ?? '-'} />
                  </td>
                  <td className="text-center">
                    {getRepairId.deliveryDate
                      ? formattedYMD(getRepairId.deliveryDate)
                      : '-'}
                  </td>
                </tr>
              ) : (
                <EmptyTr />
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RepairHistory;
