import {
  addMonths,
  format,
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
 *  SpinnerInput – 연도/월 클릭 시 인풋 전환
 * ─────────────────────────────────────────── */
interface SpinnerInputProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  label: string;
  width?: number;
}

function SpinnerInput({
  value,
  onChange,
  min,
  max,
  label,
  width = 64,
}: SpinnerInputProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(String(value));
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    setDraft(String(value));
  }, [value]);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const applyDraft = useCallback(() => {
    const n = parseInt(draft, 10);
    if (!isNaN(n) && n >= min && n <= max) {
      onChange(n);
    } else {
      setDraft(String(value));
    }
  }, [draft, min, max, onChange, value]);

  const commitAndClose = useCallback(() => {
    applyDraft();
    setEditing(false);
  }, [applyDraft]);

  const step = useCallback(
    (delta: number) => {
      const next = value + delta;
      if (next >= min && next <= max) {
        onChange(next);
        setDraft(String(next));
      }
    },
    [value, min, max, onChange],
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') commitAndClose();
    if (e.key === 'Escape') {
      setDraft(String(value));
      setEditing(false);
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      step(1);
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      step(-1);
    }
  };

  useEffect(() => {
    if (!editing) return;

    const handleOutsideClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        applyDraft();
        setEditing(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [editing, applyDraft]);

  if (!editing) {
    return (
      <span
        className='drp-caption-label'
        onClick={() => setEditing(true)}
        title={`${label} 클릭하여 변경`}
      >
        {value}
      </span>
    );
  }

  return (
    <span className='drp-spinner' style={{ width }} ref={containerRef}>
      <input
        ref={inputRef}
        type='text'
        inputMode='numeric'
        className='drp-spinner-input'
        value={draft}
        onChange={(e) => setDraft(e.target.value.replace(/[^0-9]/g, ''))}
        onBlur={() => {}}
        onKeyDown={handleKeyDown}
        style={{ width: width - 18 }}
      />
      <span className='drp-spinner-buttons'>
        <button
          type='button'
          className='drp-spinner-btn'
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            step(1);
            inputRef.current?.focus();
          }}
          tabIndex={-1}
          aria-label={`${label} 증가`}
        >
          <svg width='6' height='4' viewBox='0 0 10 6'>
            <path
              d='M1 5L5 1L9 5'
              stroke='currentColor'
              strokeWidth='1.5'
              fill='none'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
        </button>
        <button
          type='button'
          className='drp-spinner-btn'
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            step(-1);
            inputRef.current?.focus();
          }}
          tabIndex={-1}
          aria-label={`${label} 감소`}
        >
          <svg width='6' height='4' viewBox='0 0 10 6'>
            <path
              d='M1 1L5 5L9 1'
              stroke='currentColor'
              strokeWidth='1.5'
              fill='none'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
        </button>
      </span>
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
        <SpinnerInput
          value={y}
          onChange={onYearChange}
          min={1900}
          max={2100}
          label='연도'
          width={72}
        />
        <span className='drp-caption-suffix'>년</span>
        <SpinnerInput
          value={m}
          onChange={onMonthChange}
          min={1}
          max={12}
          label='월'
          width={48}
        />
        <span className='drp-caption-suffix'>월</span>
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
  const [selected, setSelected] = useState<Date | undefined>(
    date ? new Date(date) : undefined,
  );
  const [month, setMonth] = useState<Date>(date ? new Date(date) : new Date());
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
    setSelected(date ? new Date(date) : undefined);
  }, [date]);

  const formatDate = (d: Date | undefined): string =>
    d ? format(d, 'yyyy-MM-dd') : '연-월-일';

  const handleSelect = (newDate: Date | undefined) => {
    setSelected(newDate);
    onChange?.(newDate ? format(newDate, 'yyyy-MM-dd') : undefined);

    if (shouldCloseOnSelect && newDate) {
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
