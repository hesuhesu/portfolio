import { RangeDatepickerType } from './interface';
import Datepicker from './Datepicker';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';

/**
 *
 * @param format - "date" | "datetime-local" | "year" | "month" | "time"
 * @param rangeWrapperClassName - Classname applied to the whole datepicker(two-ranged-picker) wrapper
 * @param showIcon - Showing calendar icon flag
 * @param onChange - (date: string) => any -> The callback handling the startDate
 * @param value - Default startDate value
 * @param wrapperClassName - Classname applied to the startDate wrapper
 * @param className - Classname applied to the startDate input
 * @param placeholder - Placeholder startDate text
 * @param min - StartDate min value
 * @param onChangeEnd -> (date: string) => any -> The callback handling the endDate
 * @param valueEnd - Default endDate value
 * @param wrapperClassNameEnd - Classname applied to the endDate wrapper
 * @param classNameEnd - Classname applied to the endDate input
 * @param placeholderEnd - Placeholder endDate text
 * @param maxEnd - EndDate max value
 * @param disabled - disable
 * @param showButtons - For showing three buttons at the end
 */
export default function RangeDatepicker({
  format = 'date',
  rangeWrapperClassName = '',
  showIcon,

  onChange = () => {},
  value,
  wrapperClassName = '',
  className = '',
  placeholder,
  min,
  timeIntervals,

  onChangeEnd = () => {},
  valueEnd,
  wrapperClassNameEnd = '',
  classNameEnd = '',
  placeholderEnd,
  maxEnd,
  disabled,
  timeIntervalsEnd,
  showButtons = true,
}: RangeDatepickerType) {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  useEffect(() => {
    setStartDate(value ? dayjs(value).toDate() : null);
  }, [value]);

  useEffect(() => {
    setEndDate(valueEnd ? dayjs(valueEnd).toDate() : null);
  }, [valueEnd]);

  const filterTimeStart = (time: Date) => {
    if (startDate && endDate && dayjs(startDate).isSame(endDate, 'date')) {
      return time.getTime() < endDate.getTime();
    }
    return true;
  };

  const filterTimeEnd = (time: Date) => {
    if (startDate && endDate && dayjs(startDate).isSame(endDate, 'date')) {
      return time.getTime() > startDate.getTime();
    }
    return true;
  };

  const handleChange = (date: string) => {
    if (!dayjs(date).isAfter(endDate)) {
      onChange(date);
    } else {
      setStartDate(null);
    }
  };
  const handleChangeEnd = (date: string) => {
    if (!dayjs(date).isBefore(startDate)) {
      onChangeEnd(date);
    } else {
      setEndDate(null);
    }
  };

  const handlePresetClick = (monthsAgo: number) => {
    const newStartDate = dayjs().subtract(monthsAgo, 'month').toDate();
    setStartDate(newStartDate);
    onChange(dayjs(newStartDate).format('YYYY-MM-DD'));
  };
  return (
    <div className={'frm_field input_date ' + rangeWrapperClassName}>
      <Datepicker
        selectedDate={startDate}
        setSelectedDate={setStartDate}
        format={format}
        onChange={handleChange}
        wrapperClassName={wrapperClassName + ' dp-wrapper'}
        className={className}
        max={endDate ? dayjs(endDate).format('YYYY-MM-DD') : undefined}
        placeholder={placeholder}
        selectsStart
        startDate={startDate}
        endDate={endDate}
        showIcon={showIcon}
        min={min}
        disabled={disabled}
        timeIntervals={timeIntervals}
        filterTime={filterTimeStart}
      />
      <span className="txt_range">~</span>
      <Datepicker
        selectedDate={endDate}
        setSelectedDate={setEndDate}
        format={format}
        onChange={handleChangeEnd}
        wrapperClassName={wrapperClassNameEnd}
        className={classNameEnd + ' me-0'}
        min={startDate ? dayjs(startDate).format('YYYY-MM-DD') : undefined}
        placeholder={placeholderEnd}
        selectsEnd
        startDate={startDate}
        endDate={endDate}
        showIcon={showIcon}
        max={maxEnd}
        disabled={disabled}
        timeIntervals={timeIntervalsEnd}
        filterTime={filterTimeEnd}
      />
      {showButtons && (
        <div className="d-flex align-items-center gap-8px ms-20px">
          <span
            className="pill_status color-5 w-60px h-34px"
            role="button"
            onClick={() => handlePresetClick(1)}
          >
            매월
          </span>
          <span
            className="pill_status color-5 w-60px h-34px"
            role="button"
            onClick={() => handlePresetClick(3)}
          >
            분기
          </span>
          <span
            className="pill_status color-5 w-60px h-34px"
            role="button"
            onClick={() => handlePresetClick(6)}
          >
            반기
          </span>
        </div>
      )}
    </div>
  );
}
