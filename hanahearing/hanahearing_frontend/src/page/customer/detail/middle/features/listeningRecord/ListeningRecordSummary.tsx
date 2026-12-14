import {
  CustomerListeningRecordDay,
  CustomerListeningRecordListResponse,
} from '../../interface/listeningRecord';
import ListeningRecordIconBadge from './ListeningRecordIconBadge';
import './listening-record-summary.css';
import { getPracticeSummaryMeta } from './listeningRecordSummaryUtils';
import { getStatusPillClass } from './listeningRecordUtils';

type Props = {
  data: CustomerListeningRecordListResponse;
  filterLabel: string;
};

function getTotalCompletedRounds(days: CustomerListeningRecordDay[]) {
  return days.reduce((sum, day) => sum + day.completedCount, 0);
}

/** 연습·기간 요약 */
export default function ListeningRecordSummary({ data, filterLabel }: Props) {
  const recordDays = data.days.length;
  const completedRounds = getTotalCompletedRounds(data.days);
  const practiceSummary = getPracticeSummaryMeta(data);

  return (
    <div className="card mycard listening-record-summary mt-20px">
      <div className="card-body">
        <div className="resv_header">
          <div className="resv_info">
            <ListeningRecordIconBadge />
            <div>
              <div className="line1 important-14px">
                하나케어 청취기록
                <span className="blue">{filterLabel}</span>
              </div>
              <div className="line2 important-14px">
                모바일 앱 EMA 기록 현황
              </div>
            </div>
          </div>
        </div>

        <div className="row g-3 listening-record-summary__stats">
          <div className="col-md-4">
            <div className="listening-record-summary-stat listening-record-summary-stat--practice">
              <div className="listening-record-summary-stat__head">
                <span className="listening-record-summary-stat__label">
                  연습
                </span>
                <span className={getStatusPillClass(practiceSummary.status)}>
                  {practiceSummary.statusName}
                </span>
              </div>

              <div className="listening-record-summary-stat__meta">
                {practiceSummary.lines.length > 0 ? (
                  practiceSummary.lines.map((line) => (
                    <div
                      key={`${line.label}-${line.value}`}
                      className="listening-record-summary-stat__meta-row"
                    >
                      <span>{line.label}</span>
                      <span>{line.value}</span>
                    </div>
                  ))
                ) : (
                  <div className="listening-record-summary-stat__hint">
                    아직 연습 기록이 없습니다
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="listening-record-summary-stat">
              <div className="listening-record-summary-stat__label">
                기록 일수
              </div>
              <div className="listening-record-summary-stat__value">
                {recordDays}일
              </div>
              <div className="listening-record-summary-stat__hint">
                선택 기간 내 기록이 있는 날
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="listening-record-summary-stat">
              <div className="listening-record-summary-stat__label">
                완료 회차
              </div>
              <div className="listening-record-summary-stat__value">
                {completedRounds}회
              </div>
              <div className="listening-record-summary-stat__hint">
                1~4차 완료 합계
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
