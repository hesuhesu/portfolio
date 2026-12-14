import {
  addMonths,
  format,
  isBefore,
  isSameDay,
  isSameMonth,
  startOfDay,
  startOfMonth,
  subMonths,
} from 'date-fns';
import { ko } from 'date-fns/locale/ko';
import { useMemo, useState } from 'react';
import {
  DayPicker,
  type DayProps,
  type MonthCaptionProps,
} from 'react-day-picker';

interface RecordCalendarProps {
  recordedDates?: Date[];
  month?: Date;
  onMonthChange?: (month: Date) => void;
  selectedDate?: Date;
  onDaySelect?: (date: Date) => void;
  className?: string;
}

export default function RecordCalendar({
  recordedDates = [],
  month,
  onMonthChange,
  selectedDate,
  onDaySelect,
  className,
}: RecordCalendarProps) {
  const [internalMonth, setInternalMonth] = useState(() =>
    startOfMonth(month ?? new Date()),
  );
  const displayMonth = startOfMonth(month ?? internalMonth);
  const today = startOfDay(new Date());

  const changeMonth = (nextMonth: Date) => {
    const normalized = startOfMonth(nextMonth);
    if (onMonthChange) {
      onMonthChange(normalized);
      return;
    }
    setInternalMonth(normalized);
  };

  const goPrevMonth = () => {
    changeMonth(subMonths(displayMonth, 1));
  };

  const goNextMonth = () => {
    changeMonth(addMonths(displayMonth, 1));
  };

  const monthLabel = format(displayMonth, 'yyyy년 M월', { locale: ko });

  // 기록 날짜를 'yyyy-MM-dd' Set으로 정규화 (문자열로 들어와도 안전)
  const recordedKey = useMemo(() => {
    const s = new Set<string>();
    for (const d of recordedDates) {
      const date = d instanceof Date ? d : new Date(d);
      if (!isNaN(date.getTime())) s.add(format(date, 'yyyy-MM-dd'));
    }
    return s;
  }, [recordedDates]);

  const components = useMemo(
    () => ({
      // v9 MonthCaption은 null 불가 — 커스텀 캡션은 rec-cal-caption-row에서 렌더
      MonthCaption: (_props: MonthCaptionProps) => <></>,
      Day: ({ day, modifiers: _modifiers, ...tdProps }: DayProps) => {
        const date = day.date;
        const dow = date.getDay();
        const key = format(date, 'yyyy-MM-dd');

        const isOutside = !isSameMonth(date, displayMonth);
        const isToday = isSameDay(date, today);
        const isSelected = selectedDate
          ? isSameDay(date, selectedDate)
          : false;
        const isRecorded = recordedKey.has(key);
        const isPast = isBefore(startOfDay(date), today);

        const state = isOutside
          ? 'outside'
          : isToday
            ? 'today'
            : isRecorded
              ? 'recorded'
              : isPast
                ? 'unrecorded'
                : 'default';

        const weekend = dow === 0 ? ' is-sun' : dow === 6 ? ' is-sat' : '';
        const selected = isSelected ? ' is-selected' : '';

        const dayContent = (
          <>
            <span
              className={`rec-cal-day-num is-${state}${weekend}${selected}`}
            >
              {date.getDate()}
            </span>
            {isToday && <span className="rec-cal-day-label">오늘</span>}
          </>
        );

        return (
          <td {...tdProps} className="rec-cal-cell">
            {onDaySelect ? (
              <button
                type="button"
                className="rec-cal-day rec-cal-day-btn"
                onClick={() => onDaySelect(startOfDay(date))}
                aria-pressed={isSelected}
                aria-label={format(date, 'M월 d일', { locale: ko })}
              >
                {dayContent}
              </button>
            ) : (
              <span className="rec-cal-day">{dayContent}</span>
            )}
          </td>
        );
      },
    }),
    [displayMonth, onDaySelect, recordedKey, selectedDate, today],
  );

  return (
    <div className={`rec-cal${className ? ` ${className}` : ''}`}>
      <div className="rec-cal-caption-row">
        <button
          type="button"
          className="rec-cal-nav prev"
          onClick={goPrevMonth}
          aria-label="이전 달"
        >
          <span className="rec-cal-nav-icon" aria-hidden="true">
            &lt;
          </span>
        </button>

        <div className="rec-cal-caption">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M15.2852 7.71484V14C15.2852 14.7097 14.7097 15.2852 14 15.2852H2C1.29031 15.2852 0.714844 14.7097 0.714844 14V7.71484H15.2852Z"
              stroke="#133F96"
              strokeWidth="1.43"
            />
            <path
              d="M2 3.71484H14C14.7097 3.71484 15.2852 4.29031 15.2852 5V7.28516H0.714844V5C0.714844 4.29031 1.29031 3.71484 2 3.71484Z"
              stroke="#133F96"
              strokeWidth="1.43"
            />
            <rect x="7" y="1.5" width="2" height="4" rx="1" fill="#133F96" />
            <rect x="3" y="1.5" width="2" height="4" rx="1" fill="#133F96" />
            <rect x="11" y="1.5" width="2" height="4" rx="1" fill="#133F96" />
          </svg>
          <span className="rec-cal-caption-label">{monthLabel}</span>
        </div>

        <button
          type="button"
          className="rec-cal-nav next"
          onClick={goNextMonth}
          aria-label="다음 달"
        >
          <span className="rec-cal-nav-icon" aria-hidden="true">
            &gt;
          </span>
        </button>
      </div>

      <DayPicker
        month={displayMonth}
        onMonthChange={changeMonth}
        locale={ko}
        showOutsideDays
        fixedWeeks
        hideNavigation
        components={components}
        classNames={{
          root: 'rec-cal-root',
          months: 'rec-cal-months',
          month: 'rec-cal-month',
          month_grid: 'rec-cal-table',
          weekdays: 'rec-cal-head-row',
          weekday: 'rec-cal-head-cell',
          week: 'rec-cal-row',
        }}
      />

      <div className="rec-cal-legend">
        <span className="rec-cal-legend-item">
          <i className="rec-cal-legend-dot is-recorded" />
          기록완료
        </span>
        <span className="rec-cal-legend-item">
          <i className="rec-cal-legend-dot is-today" />
          오늘
        </span>
        <span className="rec-cal-legend-item">
          <i className="rec-cal-legend-dot is-unrecorded" />
          미기록
        </span>
      </div>
    </div>
  );
}
