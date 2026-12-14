import { ko } from 'date-fns/locale/ko';
import dayjs from 'dayjs';
import { useRef, useState } from 'react';
import DatePicker, { registerLocale } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import type { DefaultDatepickerType } from './interface';

registerLocale('ko', ko);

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
  showIcon = false,
  selectsStart,
  selectsEnd,
  startDate,
  endDate,
  disabled = false,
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
              ? 'HH:mm'
              : 'yyyy-MM-dd';

  const defaultMax =
    format === 'date'
      ? '9999-12-31'
      : format === 'datetime-local'
        ? '9999-12-31 23:59'
        : format === 'year'
          ? '9999'
          : format === 'month'
            ? '9999-12'
            : format === 'time'
              ? '23:59'
              : null;
  const defaultMin =
    format === 'date'
      ? '1900-01-01'
      : format === 'datetime-local'
        ? '1900-01-01 23:59'
        : format === 'year'
          ? '1900'
          : format === 'month'
            ? '1900-01'
            : format === 'time'
              ? '23:59'
              : null;

  const ref = useRef<any>(null);

  const handleChange = (date: Date | null) => {
    setSelectedDate(date);

    if (date) {
      const dayjsDate = dayjs(date);
      let formattedDate = '';

      switch (format) {
        case 'date':
          formattedDate = dayjsDate.format('YYYY-MM-DD');
          break;
        case 'datetime-local':
          formattedDate = `${dayjsDate.format('YYYY-MM-DD')} ${dayjsDate.format('HH:mm')}`;
          break;
        case 'year':
          formattedDate = dayjsDate.format('YYYY');
          break;
        case 'month':
          formattedDate = dayjsDate.format('YYYY-MM');
          break;
        case 'time':
          formattedDate = dayjsDate.format('HH:mm');
          break;
        default:
          formattedDate = dayjsDate.format('YYYY-MM-DD');
      }

      onChange(formattedDate);
    } else {
      onChange('');
    }
  };

  const [internalDate] = useState<Date | null>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // 모든 키보드 입력 차단
    e.preventDefault();
  };

  const CustomHeader = ({
    date,
    decreaseMonth,
    increaseMonth,
    prevMonthButtonDisabled,
    nextMonthButtonDisabled,
    changeYear,
    changeMonth,
  }: any) => (
    <div className='custom-header'>
      <div className='header-content'>
        <button
          type='button'
          className='nav-button prev-button'
          onClick={decreaseMonth}
          disabled={prevMonthButtonDisabled}
        />
        <div className='year-month-selectors'>
          <div className='year-selector'>
            <select
              value={date.getFullYear()}
              onChange={(e) => {
                const newYear = parseInt(e.target.value);
                changeYear(newYear); // 👈 DatePicker 내부에 바로 적용
              }}
              className='year-select '
            >
              {Array.from(
                { length: 20 },
                (_, i) => date.getFullYear() - 10 + i,
              ).map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            <span className='selector-label'>년</span>
          </div>
          <div className='month-selector'>
            <select
              value={date.getMonth()}
              onChange={(e) => {
                const newMonth = parseInt(e.target.value);
                changeMonth(newMonth);
              }}
              className='month-select'
            >
              {Array.from({ length: 12 }, (_, i) => i).map((month) => (
                <option key={month} value={month}>
                  {month + 1}
                </option>
              ))}
            </select>
            <span className='selector-label'>월</span>
          </div>
        </div>
        <button
          type='button'
          className='nav-button next-button'
          onClick={increaseMonth}
          disabled={nextMonthButtonDisabled}
        />
      </div>
    </div>
  );

  return (
    <>
      <div className='input-group date'>
        <DatePicker
          ref={ref}
          wrapperClassName={`${wrapperClassName} `}
          className={`pointer date-input ${className}`}
          // selected={selectedDate}
          selected={selectedDate || internalDate}
          onChange={handleChange}
          dateFormat={dateFormat}
          popperProps={{ strategy: 'fixed' }}
          locale={ko}
          showIcon={showIcon}
          toggleCalendarOnIconClick
          renderCustomHeader={CustomHeader}
          showMonthYearPicker={format === 'month'}
          showYearPicker={format === 'year'}
          showDateSelect={format.includes('date')}
          showTimeInput={format.includes('time')}
          maxDate={dayjs(max ?? defaultMax).toDate()}
          minDate={dayjs(min ?? defaultMin).toDate()}
          placeholderText={placeholder}
          todayButton={'오늘'}
          timeInputLabel={'시간'}
          selectsStart={selectsStart}
          selectsEnd={selectsEnd}
          startDate={startDate}
          endDate={endDate}
          portalId='root-datepicker-portal'
          disabled={disabled}
          isClearable={false}
          onKeyDown={handleKeyDown}
          // portalId='root-datepicker-portal'
        />
        <span className='date_icon' />
      </div>
    </>
  );
}
