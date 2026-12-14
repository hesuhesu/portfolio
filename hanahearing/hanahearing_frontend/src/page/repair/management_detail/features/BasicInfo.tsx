import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import {
  formattedYMD,
  formattedYMDHMS,
} from '../../../../common/utils/formatDay';
import { GetRepairIdForm } from '../../interface/management_detail';
import { PaymentStatusChip } from './PaymentStatusChip';

const BasicInfo = ({ getRepairId }: { getRepairId: GetRepairIdForm }) => {
  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <div className="d-flex align-items-start justify-content-between">
          <h3 className="card_heading">기본정보</h3>
        </div>

        <div className="table_scroll mt-20px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col />
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>고객번호</th>
                <td>{getRepairId?.customerId}</td>
                <th>고객명</th>
                <td>
                  {getRepairId?.customerAlias || getRepairId?.customerName}
                </td>
              </tr>
              <tr>
                <th>접수일시</th>
                <td>{formattedYMD(getRepairId?.repairDate)}</td>
                <th>휴대폰 번호</th>
                <td>{getRepairId?.customerTel}</td>
              </tr>
              <tr>
                <th>수리비용</th>
                <td className="text-end">
                  <DisplayNumber
                    value={getRepairId?.repairPrice ?? '-'}
                    suffix={'원'}
                  />
                </td>
                <th>담당자 명</th>
                <td>{getRepairId?.managerName}</td>
              </tr>
              <tr>
                <th>결제 상태</th>
                <td>
                  <PaymentStatusChip status={getRepairId?.repairStatus} />
                </td>
                <th>결제 일시</th>
                <td>
                  {getRepairId?.paymentItemInfo?.at(-1)?.payDate
                    ? formattedYMDHMS(
                        getRepairId?.paymentItemInfo?.at(-1)?.payDate ?? '',
                      )
                    : '-'}
                </td>
              </tr>
              <tr>
                <th>수리 분류</th>
                <td>{getRepairId?.repairTypeName}</td>
                <th>가격 분류</th>
                <td>{getRepairId?.paymentItemInfo?.at(-1)?.paymentTypeName}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BasicInfo;
