import {
  addMonths,
  format,
  isValid,
  setMonth as setDateMonth,
  setYear as setDateYear,
  startOfDay,
  subMonths,
} from 'date-fns';
import { ko } from 'date-fns/locale/ko';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  DayPicker,
  type DateRange,
  type Matcher,
  type MonthCaptionProps,
} from 'react-day-picker';
import { createPortal } from 'react-dom';

/* ───────────────────────────────────────────
 *  Context – MonthCaption에 핸들러 전달용
 * ─────────────────────────────────────────── */
interface CaptionContextValue {
  onYearChange: (year: number) => void;
  onMonthChange: (month: number) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

const CaptionContext = createContext<CaptionContextValue>({
  onYearChange: () => {},
  onMonthChange: () => {},
  onPrevMonth: () => {},
  onNextMonth: () => {},
});

/* ───────────────────────────────────────────
 *  SelectInput – 연도/월 클릭 시 커스텀 드롭다운으로 선택
 *
 *  - 트리거 클릭 시 옵션 리스트가 펼쳐짐
 *  - 외부 영역 클릭 시 닫힘
 *  - 열릴 때 현재 선택값을 가운데로 스크롤
 * ─────────────────────────────────────────── */
interface SelectInputProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  label: string;
  suffix: string; // '년' | '월'
}

function SelectInput({
  value,
  onChange,
  min,
  max,
  label,
  suffix,
}: SelectInputProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const options = useMemo(() => {
    const arr: number[] = [];
    for (let n = min; n <= max; n++) arr.push(n);
    return arr;
  }, [min, max]);

  // 외부 클릭 시 닫기
  useEffect(() => {
    if (!open) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [open]);

  // 열릴 때 현재 선택값을 가운데로 스크롤
  useEffect(() => {
    if (!open || !listRef.current) return;
    const active = listRef.current.querySelector<HTMLElement>(
      '.drp-select-option--active',
    );
    active?.scrollIntoView({ block: 'center' });
  }, [open]);

  return (
    <span className='drp-select' ref={containerRef}>
      <button
        type='button'
        className={`drp-select-trigger${open ? ' open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup='listbox'
        aria-expanded={open}
        aria-label={`${label} 선택`}
      >
        <span className='drp-select-value'>
          {value}
          {suffix}
        </span>
        <span className='drp-select-arrow'>
          <svg width='10' height='10' viewBox='0 0 10 10' fill='none'>
            <path d='M1 3L5 7L9 3' stroke='#AAAAAA' strokeLinecap='square' />
          </svg>
        </span>
      </button>

      {open && (
        <div className='drp-select-list scroll' ref={listRef} role='listbox'>
          {options.map((opt) => (
            <button
              key={opt}
              type='button'
              role='option'
              aria-selected={opt === value}
              className={`drp-select-option${
                opt === value ? ' drp-select-option--active' : ''
              }`}
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
            >
              {opt}
              {suffix}
            </button>
          ))}
        </div>
      )}
    </span>
  );
}

/* ───────────────────────────────────────────
 *  CalendarIcon
 * ─────────────────────────────────────────── */
function CalendarIcon() {
  return (
    <svg
      className='drp-input-icon'
      width='18'
      height='18'
      viewBox='0 0 18 18'
      fill='none'
    >
      <rect
        x='2'
        y='3'
        width='14'
        height='13'
        rx='2'
        stroke='currentColor'
        strokeWidth='1.4'
      />
      <path d='M2 7h14' stroke='currentColor' strokeWidth='1.4' />
      <path
        d='M6 1v4M12 1v4'
        stroke='currentColor'
        strokeWidth='1.4'
        strokeLinecap='round'
      />
    </svg>
  );
}

/* ───────────────────────────────────────────
 *  CustomMonthCaption (컴포넌트 외부 선언 → 안정된 참조)
 *  Context를 통해 핸들러를 받아 리마운트 방지
 * ─────────────────────────────────────────── */
function CustomMonthCaption({ calendarMonth }: MonthCaptionProps) {
  const { onYearChange, onMonthChange, onPrevMonth, onNextMonth } =
    useContext(CaptionContext);

  const displayDate = calendarMonth.date;
  const y = displayDate.getFullYear();
  const m = displayDate.getMonth() + 1;

  return (
    <div className='drp-caption'>
      <div className='drp-caption-labels'>
        <SelectInput
          value={y}
          onChange={onYearChange}
          min={1900}
          max={2100}
          label='연도'
          suffix='년'
        />
        <SelectInput
          value={m}
          onChange={onMonthChange}
          min={1}
          max={12}
          label='월'
          suffix='월'
        />
      </div>

      {/* ── 월 이동 화살표 (캡션과 같은 행, 오른쪽 끝) ── */}
      <div className='drp-nav'>
        <button
          type='button'
          className='drp-nav-btn'
          onClick={onPrevMonth}
          aria-label='이전 달'
        >
          <img
            alt='이전 달'
            src={`${import.meta.env.VITE_BASE_URL}/assets/icons/cal-prev.svg`}
          />
        </button>
        <button
          type='button'
          className='drp-nav-btn'
          onClick={onNextMonth}
          aria-label='다음 달'
        >
          <img
            alt='다음 달'
            src={`${import.meta.env.VITE_BASE_URL}/assets/icons/cal-next.svg`}
          />
        </button>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────
 *  usePopupPosition – 인풋 기준 팝업 좌표 계산
 *
 *  - 기본: 인풋 아래에 표시
 *  - 뷰포트 아래 공간이 부족하면 위로 표시
 *  - 스크롤/리사이즈 시 재계산
 * ─────────────────────────────────────────── */
function usePopupPosition(
  anchorRef: React.RefObject<HTMLDivElement | null>,
  open: boolean,
  popupHeight = 340,
) {
  const [pos, setPos] = useState<{
    top?: number;
    bottom?: number;
    left: number;
  } | null>(null);

  const update = useCallback(() => {
    if (!anchorRef.current) return;
    const rect = anchorRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    if (spaceBelow >= spaceAbove) {
      setPos({ top: rect.bottom + 4, left: rect.left });
    } else {
      setPos({ bottom: window.innerHeight - rect.top + 4, left: rect.left });
    }
  }, [anchorRef]);

  // open이 꺼지면 위치 초기화 → 다음에 열릴 때 다시 null부터 시작
  useEffect(() => {
    if (!open) {
      setPos(null);
      return;
    }

    // useEffect 대신 rAF로 첫 위치를 동기적으로 계산 → 깜빡임 방지
    requestAnimationFrame(update);

    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
    };
  }, [open, update]);

  return pos;
}

/* ───────────────────────────────────────────
 *  DateRangePicker 본체
 * ─────────────────────────────────────────── */
interface DateRangePickerProps {
  startDate?: string;
  endDate?: string;
  startDateTime?: string;
  endDateTime?: string;
  onChange?: (range: { startDate?: string; endDate?: string }) => void;
  onChangeStart?: (date?: string) => void;
  onChangeEnd?: (date?: string) => void;
  onChangeStartTime?: (time?: string) => void;
  onChangeEndTime?: (time?: string) => void;
  className?: string;
  /** 날짜 인풋 요소에 추가할 className */
  inputClassName?: string;
  /** Portal 대상 DOM 요소. 기본값: document.body */
  portalContainer?: HTMLElement;
  timeMode?: boolean;
  disabled?: boolean;
}

export default function DateRangePicker({
  startDate,
  endDate,
  startDateTime,
  endDateTime,
  onChange,
  onChangeStart,
  onChangeEnd,
  onChangeStartTime,
  onChangeEndTime,
  className,
  inputClassName,
  portalContainer,
  timeMode = false,
  disabled = false,
}: DateRangePickerProps) {
  const parseInputDate = (s?: string): Date | undefined => {
    if (!s || s === 'undefined') return undefined;
    const d = new Date(s);
    return isValid(d) ? d : undefined;
  };

  const [range, setRange] = useState<DateRange | undefined>({
    from: parseInputDate(startDate),
    to: parseInputDate(endDate),
  });
  const [month, setMonth] = useState<Date>(
    parseInputDate(startDate) ?? new Date(),
  );
  const [open, setOpen] = useState(false);
  /** 시작일 인풋 / 종료일 인풋 중 어떤 쪽을 편집 중인지 (캘린더는 single 모드로 한 번에 하나만 선택) */
  const [activeSegment, setActiveSegment] = useState<'start' | 'end' | null>(
    null,
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  const [startTime, setStartTime] = useState(startDateTime ?? '09:00');
  const [endTime, setEndTime] = useState(endDateTime ?? '18:00');

  // 인풋 기준 팝업 위치 계산
  const popupPos = usePopupPosition(containerRef, open);

  // 외부 클릭 시 팝업 닫기 (Portal 영역 포함)
  useEffect(() => {
    if (!open) return;

    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (containerRef.current?.contains(target)) return;
      if (popupRef.current?.contains(target)) return;
      setOpen(false);
      setActiveSegment(null);
    };

    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  useEffect(() => {
    setRange({
      from: parseInputDate(startDate),
      to: parseInputDate(endDate),
    });
  }, [startDate, endDate]);

  /** yyyy-MM-dd 문자열 기준 같은 날(종일이 아닐 때 시작·종료 시각 제약에 사용) */
  const sameCalendarDay = Boolean(
    startDate?.trim() && endDate?.trim() && startDate === endDate,
  );

  /** 종료일: 시작일 이전 날짜 비활성화 / 시작일: 종료일 이후 날짜 비활성화 */
  const dayPickerDisabled = useMemo<Matcher | Matcher[] | undefined>(() => {
    if (disabled) return true;
    if (activeSegment === 'end' && range?.from) {
      return { before: startOfDay(range.from) };
    }
    if (activeSegment === 'start' && range?.to) {
      return { after: startOfDay(range.to) };
    }
    return undefined;
  }, [disabled, activeSegment, range?.from, range?.to]);

  /** 같은 날이면 종료 시각이 시작 시각보다 이전이 되지 않도록 보정 */
  useEffect(() => {
    if (!timeMode || !sameCalendarDay) return;
    const st = startTime?.trim();
    const et = endTime?.trim();
    if (!st || !et) return;
    if (st <= et) return;
    setEndTime(st);
    onChangeEndTime?.(st);
  }, [timeMode, sameCalendarDay, startTime, endTime, onChangeEndTime]);

  const formatDate = (d: Date | undefined): string =>
    d && isValid(d) ? format(d, 'yyyy-MM-dd') : '연-월-일';

  const emitRangeChange = useCallback(
    (next: DateRange | undefined, prev: DateRange | undefined) => {
      const start = next?.from;
      const end = next?.to;

      const startStr =
        start && isValid(start) ? format(start, 'yyyy-MM-dd') : undefined;
      const endStr =
        end && isValid(end) ? format(end, 'yyyy-MM-dd') : undefined;

      const prevStartStr =
        prev?.from && isValid(prev.from)
          ? format(prev.from, 'yyyy-MM-dd')
          : undefined;
      const prevEndStr =
        prev?.to && isValid(prev.to)
          ? format(prev.to, 'yyyy-MM-dd')
          : undefined;

      onChange?.({
        startDate: startStr,
        endDate: endStr,
      });

      if (startStr !== prevStartStr) {
        onChangeStart?.(startStr);
      }
      if (endStr !== prevEndStr) {
        onChangeEnd?.(endStr);
      }
    },
    [onChange, onChangeEnd, onChangeStart],
  );

  /** 시작일 / 종료일 필드를 각각 눌렀을 때: 한 번에 하루만 선택하고 팝업을 닫는다. */
  const handleSingleSelect = (picked: Date | undefined) => {
    if (!activeSegment) return;

    let nextFrom = range?.from;
    let nextTo = range?.to;

    if (activeSegment === 'start') {
      nextFrom = picked && isValid(picked) ? picked : undefined;
      if (nextFrom && nextTo && nextTo < nextFrom) {
        nextTo = undefined;
      }
    } else {
      if (
        picked &&
        isValid(picked) &&
        range?.from &&
        startOfDay(picked) < startOfDay(range.from)
      ) {
        return;
      }
      nextTo = picked && isValid(picked) ? picked : undefined;
      nextFrom = range?.from;
    }

    const nextRange: DateRange | undefined =
      nextFrom || nextTo ? { from: nextFrom, to: nextTo } : undefined;

    setRange(nextRange);
    emitRangeChange(nextRange, range);

    setOpen(false);
    setActiveSegment(null);
  };

  const toggleSegment = (segment: 'start' | 'end') => {
    if (disabled) return;
    if (open && activeSegment === segment) {
      setOpen(false);
      setActiveSegment(null);
      return;
    }
    setActiveSegment(segment);
    setOpen(true);
    if (segment === 'start') {
      setMonth(parseInputDate(startDate) ?? range?.from ?? new Date());
    } else {
      setMonth(
        parseInputDate(endDate) ?? range?.to ?? range?.from ?? new Date(),
      );
    }
  };

  const handleYearChange = useCallback((year: number) => {
    setMonth((prev) => setDateYear(prev, year));
  }, []);

  const handleMonthChange = useCallback((m: number) => {
    setMonth((prev) => setDateMonth(prev, m - 1));
  }, []);

  const goToPrevMonth = useCallback(() => {
    setMonth((prev) => subMonths(prev, 1));
  }, []);

  const goToNextMonth = useCallback(() => {
    setMonth((prev) => addMonths(prev, 1));
  }, []);

  // Context value를 메모이세이션하여 불필요한 리렌더 방지
  const captionCtx = useMemo<CaptionContextValue>(
    () => ({
      onYearChange: handleYearChange,
      onMonthChange: handleMonthChange,
      onPrevMonth: goToPrevMonth,
      onNextMonth: goToNextMonth,
    }),
    [handleYearChange, handleMonthChange, goToPrevMonth, goToNextMonth],
  );

  /* ── 캘린더 팝업 (Portal로 렌더링) ── */
  const calendarPopup =
    open && popupPos
      ? createPortal(
          <div
            ref={popupRef}
            className='drp-popup'
            style={{
              position: 'fixed',
              top: popupPos.top ?? 'auto',
              bottom: popupPos.bottom ?? 'auto',
              left: popupPos.left,
              zIndex: 99999,
            }}
          >
            <CaptionContext.Provider value={captionCtx}>
              <DayPicker
                mode='single'
                selected={activeSegment === 'start' ? range?.from : range?.to}
                onSelect={handleSingleSelect}
                month={month}
                onMonthChange={setMonth}
                locale={ko}
                showOutsideDays
                fixedWeeks
                hideNavigation
                components={{
                  MonthCaption: CustomMonthCaption,
                }}
                disabled={dayPickerDisabled}
                classNames={{
                  root: 'drp-calendar',
                  months: 'drp-months',
                  month: 'drp-month',
                  month_grid: 'drp-table',
                  weekdays: 'drp-head-row',
                  weekday: 'drp-head-cell',
                  week: 'drp-row',
                  day: 'drp-cell',
                  day_button: 'drp-day',
                  selected: 'drp-day--selected',
                  today: 'drp-day--today',
                  outside: 'drp-day--outside',
                  range_start: 'drp-day--range-start',
                  range_end: 'drp-day--range-end',
                  range_middle: 'drp-day--range-middle',
                }}
                modifiers={
                  activeSegment === 'start' && range?.to
                    ? { pair: [range.to] }
                    : activeSegment === 'end' && range?.from
                      ? { pair: [range.from] }
                      : undefined
                }
                modifiersClassNames={{
                  pair: 'drp-day--range-middle',
                }}
              />
              {timeMode && (
                <div className='drp-time-panel'>
                  <div className='drp-time-card'>
                    <span className='drp-time-label'>시작</span>
                    <input
                      type='time'
                      className='drp-time-input'
                      value={startTime}
                      onChange={(e) => {
                        setStartTime(e.target.value);
                        onChangeStartTime?.(e.target.value);
                      }}
                      disabled={!startDate}
                      max={
                        timeMode && sameCalendarDay && endTime?.trim()
                          ? endTime
                          : undefined
                      }
                    />
                  </div>
                  <div className='drp-time-card'>
                    <span className='drp-time-label'>종료</span>
                    <input
                      type='time'
                      className='drp-time-input'
                      value={endTime}
                      onChange={(e) => {
                        setEndTime(e.target.value);
                        onChangeEndTime?.(e.target.value);
                      }}
                      disabled={!endDate}
                      min={
                        timeMode && sameCalendarDay && startTime?.trim()
                          ? startTime
                          : undefined
                      }
                    />
                  </div>
                </div>
              )}
            </CaptionContext.Provider>
          </div>,
          portalContainer ?? document.body,
        )
      : null;

  const formatDisplayDateTime = (date: Date | undefined, time?: string) => {
    const dateText = formatDate(date);

    if (!time) return dateText;

    return `${dateText} ${time}`;
  };

  return (
    <div className={`drp-wrapper ${className}`} ref={containerRef}>
      {/* ── 인풋 필드 ── */}
      <div className='filter_contents_wrap'>
        <div className='select-label'>
          <span>기간</span>
        </div>
        <div className='input-group date'>
          <div
            role='button'
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleSegment('start');
              }
            }}
            className={`my_input date pointer${open && activeSegment === 'start' ? ' active' : ''}${inputClassName ? ` ${inputClassName}` : ''}`}
            onClick={() => toggleSegment('start')}
          >
            <span className='drp-input-text'>
              {formatDisplayDateTime(
                range?.from,
                timeMode ? startTime : undefined,
              )}
            </span>
            <span className='date_icon'></span>
          </div>
        </div>
        <span className='txt_range'>~</span>
        <div className='input-group date'>
          <div
            role='button'
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleSegment('end');
              }
            }}
            className={`my_input date pointer${open && activeSegment === 'end' ? ' active' : ''}${inputClassName ? ` ${inputClassName}` : ''}`}
            onClick={() => toggleSegment('end')}
          >
            <span className='drp-input-text'>
              {formatDisplayDateTime(range?.to, timeMode ? endTime : undefined)}
            </span>
            <span className='date_icon'></span>
          </div>
        </div>
      </div>

      {/* Portal로 렌더링 */}
      {calendarPopup}
    </div>
  );
}
