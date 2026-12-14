import { useRef } from 'react';
import DatePicker, { registerLocale } from 'react-datepicker';
import dayjs from 'dayjs';
import { ko } from 'date-fns/locale/ko';
import 'react-datepicker/dist/react-datepicker.css';
import './css/datepicker.css';
import { DefaultDatepickerType } from './interface';

registerLocale('ko', ko);

/**
 * This is base component.<br/>
 * Please do not use this component, and instead use SingleDatepicker or RangeDatepicker.
 */
export default function Datepicker({
  selectedDate,
  setSelectedDate,
  format = 'date',
  onChange = () => { },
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
    onChange(date ? dayjs(date).format('YYYY-MM-DD') : '');
  };

  return (
    <DatePicker
      ref={ref}
      wrapperClassName={`w-100 ${wrapperClassName}`}
      className={`form-control ${className}`}
      selected={selectedDate}
      onChange={handleChange}
      dateFormat={dateFormat}
      popperProps={{ strategy: 'fixed' }}
      locale={ko}
      showIcon={showIcon}
      toggleCalendarOnIconClick
      icon={
        <img
          src={import.meta.env.VITE_URL_PATH + '/assets/icons/calander_icon.svg'}
          alt={''}
        />
      }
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
    />
  );
}
