import React, { useState, useRef, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { ko } from 'date-fns/locale';

interface CalendarOnlyProps {
  isOpen: boolean;
  onClose: () => void;
  onDateSelect: (date: Date | null) => void;
  selectedDate?: Date | null;
  position?: { top: number; left: number };
  inputRef?: React.RefObject<HTMLInputElement>; // inputRef prop 추가
}

const CalendarPublish: React.FC<CalendarOnlyProps> = ({
  isOpen,
  onClose,
  onDateSelect,
  selectedDate,
  position,
  inputRef, // inputRef prop 받기
}) => {
  const [internalDate, setInternalDate] = useState<Date | null>(
    selectedDate || null,
  );
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInternalDate(selectedDate || null);
  }, [selectedDate]);

  const handleDateChange = (date: Date | null) => {
    setInternalDate(date);
    onDateSelect(date);
    onClose();
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      calendarRef.current &&
      !calendarRef.current.contains(event.target as Node) &&
      inputRef?.current && // inputRef도 클릭 외부 감지에서 제외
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

  // 커스텀 헤더 컴포넌트
  const CustomHeader = ({
    date,
    decreaseMonth,
    increaseMonth,
    prevMonthButtonDisabled,
    nextMonthButtonDisabled,
  }: any) => {
    return (
      <div className='custom-header'>
        <div className='header-content'>
          {/* 이전 월 버튼 */}
          <button
            type='button'
            className='nav-button prev-button'
            onClick={decreaseMonth}
            disabled={prevMonthButtonDisabled}
          ></button>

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

          {/* 다음 월 버튼 */}
          <button
            type='button'
            className='nav-button next-button'
            onClick={increaseMonth}
            disabled={nextMonthButtonDisabled}
          ></button>
        </div>
      </div>
    );
  };

  if (!isOpen) return null;

  return (
    <div
      ref={calendarRef}
      className='calendar-only-container'
      style={
        position
          ? {
              position: 'fixed', // absolute에서 fixed로 변경
              top: position.top,
              left: position.left,
              zIndex: 9999,
            }
          : {}
      }
    >
      <span className='calender_arrow'></span>
      <DatePicker
        selected={internalDate}
        onChange={handleDateChange}
        inline
        dateFormat='yyyy-MM-dd'
        showMonthDropdown={false}
        showYearDropdown={false}
        dropdownMode='select'
        className='custom_calender'
        renderCustomHeader={CustomHeader}
        // formatWeekDay={formatWeekDay}
        locale={ko}
      />
    </div>
  );
};

export default CalendarPublish;
