import { ReturnsDetailType } from '../../interface';
import dayjs from 'dayjs';
import React from 'react';
import ReturnsTypeChip from '../../feature/ReturnsTypeChip';
import ReturnsStatusChip from '../../feature/ReturnsStatusChip';

interface Props {
  detail: ReturnsDetailType;
}

export default function Detail({ detail }: Props) {
  // 상태 칩 renderer
  const StatusChip = () => {
    let className = '';
    let subText = '';

    switch (detail.returnsStatus) {
      case '취소':
        className = 'color-5';
        subText = dayjs(detail.returnsCancelAt).format('YYYY.MM.DD');
        break;
      case '처리 완료':
        className = 'color-4';
        subText = dayjs(detail.returnsDonePostpaidAt).format('YYYY.MM.DD');
        break;
      case '거절':
        className = 'color-3';
        subText = dayjs(detail.returnsRejectAt).format('YYYY.MM.DD');
        break;
      case '승인':
        className = 'color-1';
        subText = dayjs(detail.returnsAcceptAt).format('YYYY.MM.DD');
        break;
      case '대기':
        className = 'color-5';
        break;
    }

    return (
      <div className="d-flex align-items-center">
        <span className={`pill_status h-30px ${className}`}>
          {detail.returnsStatus}
        </span>
        {subText !== '' ? (
          <span className="ms-1 returns_at_txt">{`(${subText})`}</span>
        ) : (
          <></>
        )}
      </div>
    );
  };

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
              <col style={{ width: '600px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '600px' }} />
            </colgroup>
            <tbody>
              <tr>
                <th>R 번호</th>
                <td>{detail.returnsCode}</td>
                <th>R 요청일</th>
                <td>
                  {dayjs(detail.returnsAt).isValid() &&
                    dayjs(detail.returnsAt).format('YYYY.MM.DD')}
                </td>
              </tr>
              <tr>
                <th>담당자</th>
                <td>{detail.managerName}</td>
                <th>센터명</th>
                <td>{detail.franchiseName}</td>
              </tr>
              <tr>
                <th>판매번호</th>
                <td>{detail.saleCode ?? '-'}</td>
                <th>판매(체험)일자</th>
                <td>
                  {dayjs(detail.saleDate).isValid() &&
                    dayjs(detail.saleDate).format('YYYY.MM.DD')}
                </td>
              </tr>
              <tr>
                <th>고객명</th>
                <td>{detail.customerName}</td>
                <th>R 방법</th>
                <td>
                  <ReturnsTypeChip returnsType={detail.returnsType} />
                </td>
              </tr>
              <tr>
                <th>상태</th>
                <td>
                  <ReturnsStatusChip
                    returnsStatus={detail.returnsStatus}
                    returnsStatusTimeSet={{
                      returnsCancelAt: detail.returnsCancelAt,
                      returnsDonePostpaidAt: detail.returnsDonePostpaidAt,
                      returnsRejectAt: detail.returnsRejectAt,
                      returnsAcceptAt: detail.returnsAcceptAt,
                    }}
                  />
                </td>
                <th>처리자</th>
                <td>{detail.handlerName}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
