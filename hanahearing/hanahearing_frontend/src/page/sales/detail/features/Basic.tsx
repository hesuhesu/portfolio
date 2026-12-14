import { SaleBasicType } from '../../interface';
import dayjs from 'dayjs';
import React from 'react';
import SalesStatusChip from '../../features/SalesStatusChip';

interface Props {
  basicData: SaleBasicType;
}

export default function Basic({ basicData }: Props) {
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
                <th>판매번호</th>
                <td>{basicData.saleCode}</td>
                <th>고객명</th>
                <td>{basicData?.customerAlias || basicData?.customerName}</td>
              </tr>
              <tr>
                <th>상태</th>
                <td>
                  <SalesStatusChip
                    delivered={basicData.delivered}
                    saleStatus={basicData.saleStatus}
                  />
                </td>
                <th>휴대폰 번호</th>
                <td>{basicData.customerPhoneNumber}</td>
              </tr>
              <tr>
                <th>센터명</th>
                <td>{basicData.franchiseName}</td>
                <th>담당자</th>
                <td>{basicData.managerName}</td>
              </tr>
              <tr>
                <th>판매일</th>
                <td>
                  {dayjs(basicData.saleDate).isValid() &&
                    dayjs(basicData.saleDate).format('YYYY.MM.DD')}
                </td>
                <th></th>
                <td></td>
              </tr>
              <tr>
                <th>참고</th>
                <td>{basicData.comment ?? ''}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
