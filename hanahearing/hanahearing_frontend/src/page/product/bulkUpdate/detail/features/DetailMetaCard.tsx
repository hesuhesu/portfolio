import dayjs from 'dayjs';
import {
  getProductBulkUpdateStatusLabel,
  getProductBulkUpdateStatusPillClass,
} from '../../interface/list';
import { ProductBulkUpdateDetailType } from '../../interface/detail';

interface Props {
  detail: ProductBulkUpdateDetailType;
}

/** 일괄적용 상세 헤더 메타 (상태·예약·요청자·건수) */
export default function DetailMetaCard({ detail }: Props) {
  const formatDateTime = (value?: string | null) =>
    value ? dayjs(value).format('YYYY.MM.DD HH:mm') : '-';

  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <h3 className="card_heading mb-15px">작업 정보</h3>
        <div className="table_scroll">
          <table className="table table-bordered my_table table_detail mw-unset">
            <colgroup>
              <col style={{ width: '140px' }} />
              <col />
              <col style={{ width: '140px' }} />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>상태</th>
                <td>
                  <span
                    className={`pill_status h-30px ${getProductBulkUpdateStatusPillClass(
                      detail.status,
                    )}`}
                  >
                    {getProductBulkUpdateStatusLabel(detail.status)}
                  </span>
                </td>
                <th>실행모드</th>
                <td>
                  {detail.executionMode === 'SCHEDULED' ? '예약' : '즉시'}
                </td>
              </tr>
              <tr>
                <th>설명</th>
                <td colSpan={3}>{detail.description || '-'}</td>
              </tr>
              <tr>
                <th>예약일시</th>
                <td>{formatDateTime(detail.scheduledAt)}</td>
                <th>요청자</th>
                <td>
                  {detail.requestedByName || '-'}
                  {detail.requestedByLoginId
                    ? ` (${detail.requestedByLoginId})`
                    : ''}
                </td>
              </tr>
              <tr>
                <th>성공 / 실패 / 스킵</th>
                <td>
                  {detail.successCount ?? 0} / {detail.failCount ?? 0} /{' '}
                  {detail.skipCount ?? 0}
                </td>
                <th>생성일</th>
                <td>{formatDateTime(detail.createdAt)}</td>
              </tr>
              {detail.summaryMessage ? (
                <tr>
                  <th>요약</th>
                  <td colSpan={3}>{detail.summaryMessage}</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
