import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import Datepicker from './DatePicker';
import type { SingleDatepickerType } from './interface';

/**
 *
 * @param format - "date" | "datetime-local" | "year" | "month" | "time"
 * @param onChange - (date: string) => any
 * @param value - Default date value
 * @param wrapperClassName - The classname applied to the wrapper
 * @param className - The classname applied to the input
 * @param max - Max date
 * @param min - Min date
 * @param placeholder - Placeholder text
 * @param showIcon - Showing calendar icon flag
 * @param disabled - Disable input flag
 */
export default function SingleDatepicker({
  format = 'date',
  onChange = () => {},
  value,
  wrapperClassName = '',
  className = '',
  max,
  min,
  placeholder,
  showIcon,
  disabled = false,
}: SingleDatepickerType) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(
    value ? dayjs(value).toDate() : null,
  );

  useEffect(() => {
    setSelectedDate(value ? dayjs(value).toDate() : null);
  }, [value]);

  return (
    <div className='single_date_wrap w-141px'>
      <Datepicker
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        format={format}
        onChange={onChange}
        wrapperClassName={wrapperClassName}
        className={className}
        max={max}
        min={min}
        placeholder={placeholder}
        showIcon={showIcon}
        disabled={disabled}
      />
    </div>
  );
}
