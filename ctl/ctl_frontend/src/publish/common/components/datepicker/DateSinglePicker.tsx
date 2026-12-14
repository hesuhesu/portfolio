import {
  addMonths,
  format,
  isValid,
  setMonth as setDateMonth,
  setYear as setDateYear,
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
import { DayPicker, type MonthCaptionProps } from 'react-day-picker';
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
        <div className='drp-select-list' ref={listRef} role='listbox'>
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
 *  CustomMonthCaption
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
 * ─────────────────────────────────────────── */
function usePopupPosition(
  anchorRef: React.RefObject<HTMLDivElement | null>,
  open: boolean,
  popupHeight = 340,
) {
  // usePopupPosition 반환 타입 변경
  const [pos, setPos] = useState<{
    top?: number;
    bottom?: number;
    left: number;
  } | null>(null);

  const update = useCallback(() => {
    if (!anchorRef.current) return;
    const rect = anchorRef.current.getBoundingClientRect();
    const spaceAbove = rect.top;
    const spaceBelow = window.innerHeight - rect.bottom;

    if (spaceBelow >= spaceAbove) {
      setPos({ top: rect.bottom + 4, left: rect.left });
    } else {
      setPos({ bottom: window.innerHeight - rect.top + 4, left: rect.left });
    }
  }, [anchorRef]);

  useEffect(() => {
    if (!open) {
      setPos(null);
      return;
    }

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
 *  DatePicker 본체 (Single)
 * ─────────────────────────────────────────── */
interface DatePickerProps {
  /** 선택된 날짜 (yyyy-MM-dd 형식) */
  date?: string;
  /** 선택된 시간 (HH:mm 형식) */
  dateTime?: string;
  /** 날짜 변경 콜백 */
  onChange?: (date?: string) => void;
  /** 시간 변경 콜백 */
  onChangeTime?: (time?: string) => void;
  className?: string;
  /** 날짜 인풋 요소에 추가할 className */
  inputClassName?: string;
  /** Portal 대상 DOM 요소. 기본값: document.body */
  portalContainer?: HTMLElement;
  /** 시간 선택 모드 활성화 여부 */
  timeMode?: boolean;
  /** 날짜 선택 시 자동으로 팝업 닫기 (기본값: true, timeMode일 때는 false) */
  closeOnSelect?: boolean;
  disabled?: boolean;
}

function parseInputDate(value?: string): Date | undefined {
  if (!value || value === 'undefined') return undefined;
  const parsed = new Date(value);
  return isValid(parsed) ? parsed : undefined;
}

export default function DateSinglePicker({
  date,
  dateTime,
  onChange,
  onChangeTime,
  className,
  inputClassName,
  portalContainer,
  timeMode = false,
  closeOnSelect,
  disabled = false,
}: DatePickerProps) {
  const [selected, setSelected] = useState<Date | undefined>(() =>
    parseInputDate(date),
  );
  const [month, setMonth] = useState<Date>(
    () => parseInputDate(date) ?? new Date(),
  );
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  const [time, setTime] = useState(dateTime ?? '09:00');

  // timeMode일 때는 기본적으로 닫지 않음 (시간 선택해야 하므로)
  const shouldCloseOnSelect = closeOnSelect ?? !timeMode;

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
    };

    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  useEffect(() => {
    setSelected(parseInputDate(date));
  }, [date]);

  const formatDate = (d: Date | undefined): string =>
    d && isValid(d) ? format(d, 'yyyy-MM-dd') : '연-월-일';

  const handleSelect = (newDate: Date | undefined) => {
    const nextDate = newDate && isValid(newDate) ? newDate : undefined;
    setSelected(nextDate);
    onChange?.(
      nextDate && isValid(nextDate)
        ? format(nextDate, 'yyyy-MM-dd')
        : undefined,
    );

    if (shouldCloseOnSelect && nextDate) {
      setOpen(false);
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
                selected={selected}
                onSelect={handleSelect}
                month={month}
                onMonthChange={setMonth}
                locale={ko}
                showOutsideDays
                fixedWeeks
                hideNavigation
                components={{
                  MonthCaption: CustomMonthCaption,
                }}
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
                }}
              />
              {timeMode && (
                <div className='drp-time-panel'>
                  <div className='drp-time-card'>
                    <span className='drp-time-label'>시간</span>
                    <input
                      type='time'
                      className='drp-time-input'
                      value={time}
                      onChange={(e) => {
                        setTime(e.target.value);
                        onChangeTime?.(e.target.value);
                      }}
                      disabled={!selected}
                    />
                  </div>
                </div>
              )}
            </CaptionContext.Provider>
          </div>,
          portalContainer ?? document.body,
        )
      : null;

  const formatDisplayDateTime = (d: Date | undefined, t?: string) => {
    const dateText = formatDate(d);
    if (!t) return dateText;
    return `${dateText} ${t}`;
  };

  return (
    <div
      className={`drp-wrapper ${className ?? ''}${disabled ? ' disabled' : ''}`}
      ref={containerRef}
    >
      {/* ── 인풋 필드 ── */}
      <div className='flex_row_center' onClick={() => setOpen((v) => !v)}>
        <div className='input-group date'>
          <div
            className={`my_input date pointer${open ? ' active' : ''}${inputClassName ? ` ${inputClassName}` : ''}`}
          >
            <span className='drp-input-text'>
              {formatDisplayDateTime(selected, timeMode ? time : undefined)}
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
