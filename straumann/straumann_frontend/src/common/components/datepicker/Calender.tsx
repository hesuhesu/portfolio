import { ko } from 'date-fns/locale';
import React, { useEffect, useRef, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Control, Controller, FieldValues } from 'react-hook-form';

interface CalendarPublishProps<T extends FieldValues> {
  control: Control<T>;
  name: keyof T;
  isOpen: boolean;
  onClose: () => void;
  position?: { top: number; left: number };
  inputRef?: React.RefObject<HTMLInputElement>;
  rules?: Record<string, any>;
}

const Calendar = <T extends FieldValues>({
  control,
  name,
  isOpen,
  onClose,
  position,
  inputRef,
  rules,
}: CalendarPublishProps<T>) => {
  const [internalDate, setInternalDate] = useState<Date | null>(null);
  const calendarRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = (event: MouseEvent) => {
    if (
      calendarRef.current &&
      !calendarRef.current.contains(event.target as Node) &&
      inputRef?.current &&
      !inputRef.current.contains(event.target as Node)
    ) {
      onClose();
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // 커스텀 헤더
  const CustomHeader = ({
    date,
    decreaseMonth,
    increaseMonth,
    prevMonthButtonDisabled,
    nextMonthButtonDisabled,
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
                const newDate = new Date(date);
                newDate.setFullYear(parseInt(e.target.value));
                setInternalDate(newDate);
              }}
              className='year-select'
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
                const newDate = new Date(date);
                newDate.setMonth(parseInt(e.target.value));
                setInternalDate(newDate);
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

  if (!isOpen) return null;

  return (
    <div
      ref={calendarRef}
      className='calendar-only-container'
      style={
        position
          ? {
              position: 'fixed',
              top: position.top,
              left: position.left,
              zIndex: 9999,
            }
          : {}
      }
    >
      <span className='calender_arrow'></span>
      <Controller
        control={control}
        name={name as import('react-hook-form').Path<T>}
        rules={rules}
        render={({ field: { value, onChange } }) => (
          <DatePicker
            selected={value || internalDate}
            onChange={(date) => {
              setInternalDate(date);
              onChange(date);
              onClose();
            }}
            inline
            dateFormat='yyyy-MM-dd'
            renderCustomHeader={CustomHeader}
            locale={ko}
            className='custom_calender'
          />
        )}
      />
    </div>
  );
};

export default Calendar;
