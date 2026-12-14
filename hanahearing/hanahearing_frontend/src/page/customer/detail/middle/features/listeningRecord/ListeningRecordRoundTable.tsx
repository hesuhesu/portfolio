import { CustomerListeningRecordRound } from '../../interface/listeningRecord';
import {
  formatListeningDate,
  formatListeningTime,
  getRoundWindowLabel,
  getStatusPillClass,
  isRoundDetailAvailable,
} from './listeningRecordUtils';

type Props = {
  rounds: CustomerListeningRecordRound[];
  onOpenDetail: (round: CustomerListeningRecordRound) => void;
  showSendTime?: boolean;
  showRecordDate?: boolean;
};

/** 회차 목록 테이블 — 연습·1~4차 공통 */
export default function ListeningRecordRoundTable({
  rounds,
  onOpenDetail,
  showSendTime = true,
  showRecordDate = false,
}: Props) {
  return (
    <div className="table-responsive">
      <table className="table my_table mb-0">
        <thead>
          <tr>
            {showRecordDate ? <th className="text-center">기록일</th> : null}
            <th className="text-center">회차</th>
            <th className="text-center">시간대</th>
            {showSendTime ? <th className="text-center">수신</th> : null}
            <th className="text-center">시작</th>
            <th className="text-center">완료</th>
            <th className="text-center">상태</th>
            <th className="text-center">상세</th>
          </tr>
        </thead>
        <tbody>
          {rounds.map((round) => {
            const canOpenDetail = isRoundDetailAvailable(round);
            return (
              <tr
                key={`${round.emaRoundId ?? 'none'}-${round.emaDate ?? round.dailySequence}`}
              >
                {showRecordDate ? (
                  <td className="text-center">
                    {formatListeningDate(round.emaDate ?? round.endAt)}
                  </td>
                ) : null}
                <td className="text-center fw-semibold">{round.label}</td>
                <td className="text-center">{getRoundWindowLabel(round)}</td>
                {showSendTime ? (
                  <td className="text-center">
                    {formatListeningTime(round.sendTime)}
                  </td>
                ) : null}
                <td className="text-center">
                  {formatListeningTime(round.startAt)}
                </td>
                <td className="text-center">
                  {formatListeningTime(round.endAt)}
                </td>
                <td className="text-center">
                  <span className={getStatusPillClass(round.status)}>
                    {round.statusName}
                  </span>
                </td>
                <td className="text-center">
                  {canOpenDetail ? (
                    <button
                      type="button"
                      className="btn btn-light w-75px btn_xs d-block mx-auto"
                      onClick={() => onOpenDetail(round)}
                    >
                      보기
                    </button>
                  ) : (
                    '-'
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
