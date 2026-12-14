import dayjs from 'dayjs';
import {
  CustomerListeningRecordDay,
  CustomerListeningRecordRound,
} from '../../interface/listeningRecord';
import ListeningRecordIconBadge from './ListeningRecordIconBadge';
import { formatListeningDate } from './listeningRecordUtils';
import ListeningRecordRoundTable from './ListeningRecordRoundTable';

type Props = {
  day: CustomerListeningRecordDay;
  onOpenDetail: (round: CustomerListeningRecordRound) => void;
};

/** 일별 1~4차 청취기록 카드 */
export default function ListeningRecordDayCard({ day, onOpenDetail }: Props) {
  const isToday = dayjs(day.emaDate).isSame(dayjs(), 'day');

  return (
    <div className="card mycard blue mt-20px">
      <div className="card-body">
        <div className="card mycard">
          <div className="card-body">
            <div className="resv_header">
              <div className="resv_info">
                <ListeningRecordIconBadge />
                <div>
                  <div className="line1 important-14px">
                    {formatListeningDate(day.emaDate)}
                    {isToday ? <span className="blue">오늘</span> : null}
                  </div>
                  <div className="line2 important-14px">1~4차 청취 기록</div>
                </div>
              </div>
              <div className="resv_date important-14px">
                <span>완료</span>
                {day.completedCount}/4
              </div>
            </div>

            <div className="mt-3">
              <ListeningRecordRoundTable
                rounds={day.rounds}
                onOpenDetail={onOpenDetail}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
