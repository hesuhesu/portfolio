import type { PointHistoryItem } from '@/api/point';
import { formatPointAmount } from '../constants/pointPolicy';

type PointHistoryTabProps = {
  items: PointHistoryItem[];
  isLoading: boolean;
};

/** yy-MM-dd N차 기록 — 날짜·라벨 분리 표시 */
function parseRecordTitle(title: string): {
  date: string | null;
  label: string;
} {
  const match = title.match(/^(\d{2}-\d{2}-\d{2})\s+(.+)$/);
  if (!match) {
    return { date: null, label: title };
  }
  return { date: match[1], label: match[2] };
}

/** 포인트 내역 탭 */
function PointHistoryTab({ items, isLoading }: PointHistoryTabProps) {
  if (isLoading) {
    return <p className="f-14px lh-140 t-grey t-center">불러오는 중...</p>;
  }

  if (items.length === 0) {
    return (
      <p className="f-14px lh-140 t-grey t-center">
        아직 포인트 내역이 없습니다.
      </p>
    );
  }

  return (
    <div className="flex_col w-100 g-10px">
      {items.map((item) => {
        const isPlus = item.changedAmount > 0;
        const amountLabel = `${isPlus ? '+' : '-'}${formatPointAmount(Math.abs(item.changedAmount))}`;
        const { date, label } = parseRecordTitle(item.title);

        return (
          <article
            key={item.pointHistoryId}
            className="line_wrap br_d9 history_item"
          >
            <div className="history_item__main flex_row_center g-12px">
              <div
                className={`history_icon ${item.iconType}`}
                aria-hidden="true"
              />
              <div className="flex_col g-4px minw-0">
                <p className="history_item__title">
                  {date ? (
                    <>
                      <span className="history_item__date">{date}</span>
                      <span className="history_item__label">{label}</span>
                    </>
                  ) : (
                    <span className="history_item__label">{label}</span>
                  )}
                </p>
                {item.subtitle || item.timeLabel ? (
                  <div className="history_item__meta flex_row_center g-6px">
                    {item.subtitle ? (
                      <span
                        className={
                          item.iconType === 'moon' ? 't-night' : 't-day'
                        }
                      >
                        {item.subtitle}
                      </span>
                    ) : null}
                    {item.timeLabel ? <span>{item.timeLabel}</span> : null}
                  </div>
                ) : null}
              </div>
            </div>
            <span
              className={`history_item__amount ${isPlus ? 'plus' : 'minus'}`}
            >
              {amountLabel}
            </span>
          </article>
        );
      })}
    </div>
  );
}

export default PointHistoryTab;
