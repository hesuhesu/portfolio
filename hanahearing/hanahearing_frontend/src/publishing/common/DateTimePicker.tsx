import React, { useMemo, useRef } from 'react';

import 'react-datepicker/dist/react-datepicker.css';
import DatePicker, {
  CalendarContainer,
  ReactDatePickerCustomHeaderProps,
} from 'react-datepicker';
import moment from 'moment';

interface CustomDatepickerPropsType {
  type: 'date' | 'datetime-local' | 'year' | 'month' | 'time';
  className: any;
  name: any;
  value: any;
  onChangeCallback?: any;
  paramFormat?: any;
  max?: any;
  min?: any;
  disabled?: any;
  id?: any;
  showTimeSelect?: boolean;
}

export default function CustomDateTimePicker(props: CustomDatepickerPropsType) {
  const {
    type,
    className,
    name,
    value,
    onChangeCallback,
    paramFormat,
    max,
    min,
    disabled,
    id,
    showTimeSelect,
  } = props;

  const ref = useRef<any>(null);

  const momentFormat = paramFormat
    ? paramFormat
    : type === 'date'
      ? 'YYYY-MM-DD'
      : type === 'datetime-local'
        ? 'YYYY-MM-DD HH:mm'
        : type === 'year'
          ? 'YYYY'
          : type === 'month'
            ? 'YYYY-MM'
            : type === 'time'
              ? 'HH:mm'
              : '';
  const dateFormat =
    type === 'date'
      ? 'yyyy-MM-dd'
      : type === 'datetime-local'
        ? 'yyyy-MM-dd HH:mm'
        : type === 'year'
          ? 'YYYY'
          : type === 'month'
            ? 'YYYY-MM'
            : type === 'time'
              ? 'HH:mm'
              : '';
  const placeholderText =
    type === 'date'
      ? '연도-월-일'
      : type === 'datetime-local'
        ? '연도-월-일 시:분'
        : type === 'year'
          ? '연도'
          : type === 'month'
            ? '연도-월'
            : type === 'time'
              ? '시:분'
              : '';
  // const maxDate = moment().format(paramFormat);
  const maxDate =
    type === 'date'
      ? '9999-12-31'
      : type === 'datetime-local'
        ? '9999-12-31 23:59'
        : type === 'year'
          ? '9999'
          : type === 'month'
            ? '9999-12'
            : type === 'time'
              ? '23:59'
              : '';
  const minDate =
    type === 'date'
      ? '1900-01-01'
      : type === 'datetime-local'
        ? '1900-01-01 23:59'
        : type === 'year'
          ? '1900'
          : type === 'month'
            ? '1900-01'
            : type === 'time'
              ? '23:59'
              : '';

  const dtToStr = (dt: Date) => {
    const momentDt = moment(dt);

    if (momentDt.format(momentFormat) === 'Invalid date') {
      return;
    } else {
      return momentDt.format(momentFormat);
    }
  };

  const onChangeHandler = (dt: Date | null) => {
    if (dt) {
      const e = { target: { name: name, value: dtToStr(dt) } };
      if (onChangeCallback) {
        onChangeCallback(e);
      }
    }
  };

  const yearOption = useMemo(() => {
    const startYear = 1899;
    const endYear = moment().toDate().getFullYear() + 10;

    return Array.from(
      { length: endYear - startYear },
      (_, i) => endYear - i,
    ).map((el) => (
      <option
        style={
          moment().toDate().getFullYear() === el
            ? { backgroundColor: '#c3dfff' }
            : {}
        }
        value={el}
      >
        {el}
      </option>
    ));
  }, []);

  const monthOption = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => i + 1).map((el) => (
      <option value={el - 1}>{el}</option>
    ));
  }, []);

  return (
    <DatePicker
      ref={ref}
      placeholderText={placeholderText}
      id={id}
      wrapperClassName={``}
      className={`${className} myDateTimePickers`}
      selected={value ? moment(value).toDate() : null}
      onChange={(dt) => onChangeHandler(dt)}
      showTimeSelect
      dateFormat="yyyy-M-d,  h:mm aa"
      popperProps={{ strategy: 'fixed' }}
      locale={'ko'}
      maxDate={max ?? maxDate}
      minDate={min ?? minDate}
      disabled={disabled}
      calendarContainer={({ className, children }) => {
        return (
          <div className="myDateTimePicker">
            <CalendarContainer className={className}>
              {children}
            </CalendarContainer>
          </div>
        );
      }}
    />
  );
}
