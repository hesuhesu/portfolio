import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import Datepicker from './DatePicker';
import { RangeDatepickerType } from './interface';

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
 */
export default function RangeDatepicker({
  format = 'date',
  rangeWrapperClassName = 'flex_row_center',
  showIcon,

  onChange = () => {},
  value,
  wrapperClassName = '',
  className = '',
  placeholder,
  min,

  onChangeEnd = () => {},
  valueEnd,
  wrapperClassNameEnd = '',
  classNameEnd = '',
  placeholderEnd,
  maxEnd,
}: RangeDatepickerType) {
  const [startDate, setStartDate] = useState<Date | null>(
    value ? dayjs(value).toDate() : null,
  );
  const [endDate, setEndDate] = useState<Date | null>(
    valueEnd ? dayjs(valueEnd).toDate() : null,
  );

  useEffect(() => {
    setStartDate(value ? dayjs(value).toDate() : null);
  }, [value]);

  useEffect(() => {
    setEndDate(valueEnd ? dayjs(valueEnd).toDate() : null);
  }, [valueEnd]);

  return (
    <div className='filter_contents_wrap w-295px'>
      <div className='select-label'>
        <span>조회기간</span>
      </div>
      <div className={rangeWrapperClassName}>
        <Datepicker
          selectedDate={startDate}
          setSelectedDate={setStartDate}
          format={format}
          onChange={onChange}
          wrapperClassName={wrapperClassName}
          className={className}
          max={endDate ? dayjs(endDate).format('YYYY-MM-DD') : undefined}
          placeholder={placeholder}
          selectsStart
          startDate={startDate}
          endDate={endDate}
          showIcon={showIcon}
          min={min}
        />
        <span className='txt_range'>~</span>
        <Datepicker
          selectedDate={endDate}
          setSelectedDate={setEndDate}
          format={format}
          onChange={onChangeEnd}
          wrapperClassName={wrapperClassNameEnd}
          className={classNameEnd + ' me-0'}
          min={startDate ? dayjs(startDate).format('YYYY-MM-DD') : undefined}
          placeholder={placeholderEnd}
          selectsEnd
          startDate={startDate}
          endDate={endDate}
          showIcon={showIcon}
          max={maxEnd}
        />
      </div>
    </div>
  );
}
