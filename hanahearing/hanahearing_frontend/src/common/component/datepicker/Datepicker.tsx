import { useEffect, useRef } from 'react';
import DatePicker, { registerLocale } from 'react-datepicker';
import dayjs from 'dayjs';
import { ko } from 'date-fns/locale/ko';
import 'react-datepicker/dist/react-datepicker.css';
import './css/datepicker.css';
import { DefaultDatepickerType } from './interface';

registerLocale('ko', ko);

/** 날짜 표시(YYYY-MM-DD)에서 커서 위치(0~9) → 숫자 인덱스(0~7) */
const CURSOR_TO_DIGIT = [0, 1, 2, 3, 4, 4, 5, 6, 6, 7] as const;
/** 숫자 인덱스(0~7) 편집 후 커서가 이동할 표시 위치 */
const NEXT_CURSOR = [1, 2, 3, 5, 6, 8, 9, 10] as const;

/**
 * This is base component.<br/>
 * Please do not use this component, and instead use SingleDatepicker or RangeDatepicker.
 */
export default function Datepicker({
  selectedDate,
  setSelectedDate,
  format = 'date',
  onChange = () => {},
  wrapperClassName = '',
  className = '',
  max,
  min,
  placeholder,
  showIcon = true,
  selectsStart,
  selectsEnd,
  startDate,
  endDate,
  disabled,
  timeIntervals,
  filterTime,
  tabIndex,
}: DefaultDatepickerType) {
  const dateFormat =
    format === 'date'
      ? 'yyyy-MM-dd'
      : format === 'datetime-local'
        ? 'yyyy-MM-dd HH:mm'
        : format === 'year'
          ? 'yyyy'
          : format === 'month'
            ? 'yyyy-MM'
            : format === 'time'
              ? 'HH:mm:00'
              : 'yyyy-MM-dd';
  const changeFormat =
    format === 'date'
      ? 'YYYY-MM-DD'
      : format === 'datetime-local'
        ? 'YYYY-MM-DDTHH:mm:00'
        : format === 'year'
          ? 'YYYY'
          : format === 'month'
            ? 'YYYY-MM'
            : format === 'time'
              ? 'HH:mm:00'
              : 'YYYY-MM-DD';
  const defaultMax =
    format === 'date'
      ? '9999-12-31'
      : format === 'datetime-local'
        ? '9999-12-31 23:59:59'
        : format === 'year'
          ? '9999'
          : format === 'month'
            ? '9999-12'
            : format === 'time'
              ? '23:59:59'
              : null;
  const defaultMin =
    format === 'date'
      ? '1900-01-01'
      : format === 'datetime-local'
        ? '1900-01-01 00:00:00'
        : format === 'year'
          ? '1900'
          : format === 'month'
            ? '1900-01'
            : format === 'time'
              ? '00:00:00'
              : null;

  const ref = useRef<any>(null);
  /** date 포맷일 때 커서 인식 삽입을 위한 이전 표시 값 */
  const prevValueRef = useRef<string>('');
  /** Enter 키로 입력 직후 react-datepicker 재호출만 막기 위한 플래그 (캘린더 클릭은 허용) */
  const justAcceptedFromEnterRef = useRef<boolean>(false);

  useEffect(() => {
    if (format === 'date') {
      prevValueRef.current =
        selectedDate && isValidDate(selectedDate)
          ? dayjs(selectedDate).format('YYYY-MM-DD')
          : '';
    }
  }, [format, selectedDate]);

  const isValidDate = (date: Date | null) => {
    return date instanceof Date && !isNaN(date.getTime());
  };

  const handleChange = (date: Date | null) => {
    const formattedYmd =
      date && isValidDate(date) ? dayjs(date).format('YYYY-MM-DD') : null;

    // Enter 이후 react-datepicker가 이전 selected 값으로 onChange를 다시 호출하는 케이스만 방지
    // - 캘린더에서 날짜 클릭은 허용 (justAcceptedFromEnterRef가 false인 경우)
    if (
      format === 'date' &&
      formattedYmd &&
      prevValueRef.current &&
      formattedYmd !== prevValueRef.current &&
      justAcceptedFromEnterRef.current
    ) {
      justAcceptedFromEnterRef.current = false;
      return;
    }
    // 수락 후 다음 이벤트 루프에서 플래그 해제 (같은 틱의 재호출은 막고, 이후 캘린더 클릭은 허용)
    if (justAcceptedFromEnterRef.current) {
      queueMicrotask(() => {
        justAcceptedFromEnterRef.current = false;
      });
    }

    if (date && isValidDate(date)) {
      setSelectedDate(date);
      onChange(dayjs(date).format(changeFormat));
    } else {
      setSelectedDate(null);
      onChange(null as any);
    }
  };

  const handleChangeRaw = (string: string) => {
    const dt = dayjs(string).toDate();

    handleChange(dt);
  };

  // 새로운 input 포맷팅
  const onlyNumbers = (value: string) => value.replace(/\D/g, '');

  const isLeapYear = (year: number) =>
    (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

  const getMaxDay = (year: number, month: number) => {
    if (month === 2) return isLeapYear(year) ? 29 : 28;
    if ([4, 6, 9, 11].includes(month)) return 30;
    return 31;
  };

  // year
  const formatYearInput = (value?: string) => {
    if (!value) return '';
    return onlyNumbers(value).slice(0, 4);
  };
  // month
  const formatMonthInput = (value?: string) => {
    if (!value) return '';

    const nums = onlyNumbers(value);
    if (nums.length <= 4) return nums;

    const year = nums.slice(0, 4);
    let mm = nums.slice(4, 6);

    if (mm.length === 2) {
      const m = Math.min(Math.max(+mm, 1), 12);
      mm = String(m).padStart(2, '0');
    }

    return `${year}-${mm}`;
  };

  const formatDateInput = (value?: string) => {
    if (!value) return '';

    const nums = value.replace(/\D/g, '');

    if (nums.length <= 4) return nums;

    const year = nums.slice(0, 4);
    let result = `${year}-`;

    if (nums.length <= 6) {
      let mm = nums.slice(4, 6);
      if (mm.length === 2) {
        const m = Math.min(Math.max(+mm, 1), 12);
        mm = String(m).padStart(2, '0');
      }
      return result + mm;
    }

    let mm = nums.slice(4, 6);
    const month = Math.min(Math.max(+mm, 1), 12);
    mm = String(month).padStart(2, '0');
    result += `${mm}-`;

    let dd = nums.slice(6, 8);
    const maxDay = getMaxDay(+year, month);
    if (dd.length === 2) {
      const d = Math.min(Math.max(+dd, 1), maxDay);
      dd = String(d).padStart(2, '0');
    }

    return result + dd;
  };

  // time
  const formatTimeInput = (value?: string) => {
    if (!value) return '';

    const nums = onlyNumbers(value);
    if (nums.length <= 2) return nums;

    let hh = nums.slice(0, 2);
    let mm = nums.slice(2, 4);

    const h = Math.min(Math.max(+hh, 0), 23);
    hh = String(h).padStart(2, '0');

    if (mm.length === 2) {
      const m = Math.min(Math.max(+mm, 0), 59);
      mm = String(m).padStart(2, '0');
    }

    return mm ? `${hh}:${mm}` : hh;
  };

  // datetime-local
  const formatDateTimeInput = (value?: string) => {
    if (!value) return '';

    const nums = onlyNumbers(value);
    if (nums.length <= 8) {
      return formatDateInput(nums);
    }

    const datePart = formatDateInput(nums.slice(0, 8));
    const timePart = formatTimeInput(nums.slice(8, 12));

    return timePart ? `${datePart} ${timePart}` : datePart;
  };

  const formatInputByType = (value?: string) => {
    switch (format) {
      case 'year':
        return formatYearInput(value);
      case 'month':
        return formatMonthInput(value);
      case 'time':
        return formatTimeInput(value);
      case 'datetime-local':
        return formatDateTimeInput(value);
      case 'date':
      default:
        return formatDateInput(value);
    }
  };

  return (
    <DatePicker
      ref={ref}
      wrapperClassName={`${wrapperClassName}`}
      className={`form-control ${className}`}
      selected={isValidDate(selectedDate) ? selectedDate : null}
      onChange={handleChange}
      onKeyDown={(e) => {
        const input = e.target as HTMLInputElement;

        // Enter 시 인풋 표시값을 먼저 반영하고, react-datepicker가 이전 selected로 onChange 재호출하는 것 방지
        if (format === 'date' && e.key === 'Enter') {
          const value = input.value;
          if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
            const parsed = dayjs(value, 'YYYY-MM-DD');
            if (parsed.isValid()) {
              e.preventDefault();
              e.stopPropagation();
              prevValueRef.current = value;
              justAcceptedFromEnterRef.current = true;
              handleChange(parsed.toDate());
            }
          }
          return;
        }

        if (format !== 'date') return;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(input.value)) return;
        if (!/^\d$/.test(e.key)) return;

        const start = input.selectionStart ?? 0;
        const end = input.selectionEnd ?? start;
        if (end - start > 1 || start >= 10) return;

        e.preventDefault();

        const digitIdx = CURSOR_TO_DIGIT[start] ?? 7;
        const digits = input.value.replace(/\D/g, '');
        const newDigits =
          digits.slice(0, digitIdx) + e.key + digits.slice(digitIdx + 1);
        const formatted = formatDateInput(newDigits);

        input.value = formatted;
        prevValueRef.current = formatted;

        const nextPos = NEXT_CURSOR[digitIdx] ?? 10;
        requestAnimationFrame(() => {
          input.setSelectionRange(nextPos, nextPos);
        });

        const parsed = dayjs(formatted, 'YYYY-MM-DD');
        if (parsed.isValid()) {
          handleChange(parsed.toDate());
        }
      }}
      onChangeRaw={(e) => {
        const target = e?.target as HTMLInputElement | null;
        if (!target || typeof target.value !== 'string') return;
        const newValue = target.value;

        if (format === 'date') {
          const prevValue = prevValueRef.current;
          const prevDigits = onlyNumbers(prevValue);
          const newDigits = onlyNumbers(newValue);

          if (prevDigits.length === 8 && newDigits.length === 9) {
            // 덮어쓰기 폴백 (모바일 등): 커서 위치로 삽입 지점 판별
            const cursorAfter = target.selectionStart ?? newValue.length;
            let digitCount = 0;
            for (let i = 0; i < cursorAfter && i < newValue.length; i++) {
              if (/\d/.test(newValue[i])) digitCount++;
            }
            const insertIdx = Math.max(0, digitCount - 1);
            const resultDigits =
              prevDigits.slice(0, insertIdx) +
              newDigits[insertIdx] +
              prevDigits.slice(insertIdx + 1);

            const formatted = formatDateInput(resultDigits);
            target.value = formatted;
            prevValueRef.current = formatted;

            const nextPos = NEXT_CURSOR[insertIdx] ?? 10;
            requestAnimationFrame(() => {
              target.setSelectionRange(nextPos, nextPos);
            });

            const parsed = dayjs(formatted, 'YYYY-MM-DD');
            if (parsed.isValid()) {
              handleChange(parsed.toDate());
            }
            return;
          }
        }

        const fallbackFormatted = formatInputByType(newValue);
        target.value = fallbackFormatted;
        prevValueRef.current = target.value;

        if (
          format === 'date' &&
          /^\d{4}-\d{2}-\d{2}$/.test(target.value) &&
          dayjs(target.value, 'YYYY-MM-DD').isValid()
        ) {
          handleChange(dayjs(target.value, 'YYYY-MM-DD').toDate());
        }
      }}
      dateFormat={dateFormat}
      popperProps={{ strategy: 'fixed' }}
      locale={ko}
      showIcon={showIcon}
      toggleCalendarOnIconClick
      icon={
        <img
          src={process.env.PUBLIC_URL + '/assets/icons/icon_calendar_input.svg'}
          alt={''}
          style={{ cursor: 'pointer' }}
        />
      }
      showMonthYearPicker={format === 'month'}
      showFullMonthYearPicker={format === 'month'}
      showTimeInput={format.includes('time') && !timeIntervals}
      showTimeSelect={format.includes('time') && !!timeIntervals}
      maxDate={dayjs(max ?? defaultMax).toDate()}
      minDate={dayjs(min ?? defaultMin).toDate()}
      placeholderText={placeholder}
      timeInputLabel={'시간'}
      selectsStart={selectsStart}
      selectsEnd={selectsEnd}
      startDate={startDate != null && isValidDate(startDate) ? startDate : null}
      endDate={endDate != null && isValidDate(endDate) ? endDate : null}
      disabled={disabled}
      tabIndex={tabIndex}
      timeIntervals={timeIntervals}
      filterTime={filterTime}
      renderCustomHeader={({
        date,
        changeYear,
        changeMonth,
        decreaseMonth,
        increaseMonth,
        prevMonthButtonDisabled,
        nextMonthButtonDisabled,
      }) => (
        <div className="datepicker-headertop">
          <button
            type="button"
            className="btn btn-default btn_calendar_nav border-0"
            onClick={decreaseMonth}
            disabled={prevMonthButtonDisabled}
          >
            <img
              alt=""
              src={
                process.env.PUBLIC_URL +
                '/assets/icons/icon-calendar-left-arrow.png'
              }
            />
          </button>
          <select
            className="form-select year"
            value={date.getFullYear()}
            onChange={(e) => changeYear(parseInt(e.target.value, 10))}
          >
            {Array.from({ length: 201 }, (_, i) => 1900 + i).map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
          <span style={{ fontWeight: 700 }}>년</span>
          <select
            className="form-select month"
            value={date.getMonth()}
            onChange={(e) => changeMonth(parseInt(e.target.value, 10))}
          >
            {[
              '1',
              '2',
              '3',
              '4',
              '5',
              '6',
              '7',
              '8',
              '9',
              '10',
              '11',
              '12',
            ].map((monthName, idx) => (
              <option key={monthName} value={idx}>
                {monthName}
              </option>
            ))}
          </select>
          <span style={{ fontWeight: 700 }}>월</span>
          <button
            type="button"
            className="btn btn-default btn_calendar_nav"
            onClick={increaseMonth}
            disabled={nextMonthButtonDisabled}
          >
            <img
              className="m-0"
              alt=""
              src={
                process.env.PUBLIC_URL +
                '/assets/icons/icon-calendar-right-arrow.png'
              }
            />
          </button>
        </div>
      )}
    />
  );
}
