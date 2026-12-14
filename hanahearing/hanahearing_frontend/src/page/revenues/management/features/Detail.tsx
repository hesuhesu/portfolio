import React from 'react';
import { RevenuesManagementDetailType } from '../../interface/management';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';

interface Props {
  revenuesManagementDetail: RevenuesManagementDetailType;
  toggleModify: () => any;
  btnDelete: () => any;
}

export default function Detail({
  revenuesManagementDetail,
  toggleModify,
  btnDelete,
}: Props) {
  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <h3 className="card_heading mb-20px">매입 정보</h3>
        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '200px' }} />
              <col style={{ width: '33.7%' }} />
              <col style={{ width: '200px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>매입명</th>
                <td>{revenuesManagementDetail.purchaseName}</td>
                <th>매입종류</th>
                <td>
                  {revenuesManagementDetail.purchaseType == '1'
                    ? '인건비'
                    : revenuesManagementDetail.purchaseType == '2'
                      ? '임대료'
                      : revenuesManagementDetail.purchaseType == '3'
                        ? '운영비'
                        : revenuesManagementDetail.purchaseType == '4'
                          ? '기기 및 장비'
                          : revenuesManagementDetail.purchaseType == '5'
                            ? '마케팅 및 광고비'
                            : revenuesManagementDetail.purchaseType == '6'
                              ? '통신비'
                              : revenuesManagementDetail.purchaseType == '7'
                                ? '기타'
                                : revenuesManagementDetail.purchaseType == '8'
                                  ? '세금 및 보험'
                                  : revenuesManagementDetail.purchaseType == '9'
                                    ? '상품'
                                    : ''}
                </td>
              </tr>
              <tr>
                <th>금액(원)</th>
                <td>
                  <DisplayNumber value={revenuesManagementDetail.totalAmount} />
                </td>
                <th>일자</th>
                <td>{revenuesManagementDetail.occurredAt}</td>
              </tr>
              <tr className="h-85px">
                <th>메모</th>
                <td className="valign-top py-10px">
                  {revenuesManagementDetail.content}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="row mt-25px">
          <div className="col-12 d-flex align-items-center justify-content-end">
            <button
              className="btn btn-light color-2 w-90px btn_md"
              onClick={toggleModify}
            >
              수정
            </button>
            <button
              className="btn btn-danger w-90px btn_md ms-5px"
              onClick={btnDelete}
            >
              삭제
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
