import React, { useMemo, useRef } from 'react';

import 'react-datepicker/dist/react-datepicker.css';
import DatePicker, { ReactDatePickerCustomHeaderProps } from 'react-datepicker';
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
}

export default function CustomDatepicker(props: CustomDatepickerPropsType) {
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
      wrapperClassName={``}
      className={`${className}`}
      selected={value ? moment(value).toDate() : null}
      onChange={(dt) => onChangeHandler(dt)}
      maxDate={max ?? maxDate}
      minDate={min ?? minDate}
      disabled={disabled}
      id={id}
      placeholderText={placeholderText}
      dateFormat={dateFormat}
      popperProps={{ strategy: 'fixed' }}
      locale={'ko'}
      showMonthYearPicker={type === 'month'}
      showYearPicker={type === 'year'}
      showDateSelect={type.includes('date')}
      showTimeInput={type.includes('time')}
      timeInputLabel={'시간'}
      renderCustomHeader={(
        customDatepickerHeaderProps: ReactDatePickerCustomHeaderProps,
      ) => {
        const {
          date,
          changeYear,
          changeMonth,
          increaseMonth,
          decreaseMonth,
          prevMonthButtonDisabled,
          nextMonthButtonDisabled,
          increaseYear,
          decreaseYear,
          prevYearButtonDisabled,
          nextYearButtonDisabled,
        } = customDatepickerHeaderProps;

        const yearChangeHandler = (e: React.ChangeEvent<HTMLSelectElement>) => {
          const selectYearValue = e.target.value;

          changeYear(Number(selectYearValue));
        };

        const monthChangeHandler = (
          e: React.ChangeEvent<HTMLSelectElement>,
        ) => {
          const selectMonthValue = e.target.value;

          changeMonth(Number(selectMonthValue));
        };

        const getYearGroup = () => {
          const baseStartYear = 2017;
          const cycle = 12;

          const groupIndex = Math.floor(
            (Number(date.getFullYear()) - baseStartYear) / cycle,
          );

          const groupStart = baseStartYear + groupIndex * cycle;
          const groupEnd = groupStart + cycle - 1;

          return { groupIndex, groupStart, groupEnd };
        };

        return (
          <div className="datepicker-headertop">
            {/* decrease month button */}
            {type !== 'time' && (
              <button
                className="btn btn-default btn_calendar_nav"
                onClick={type === 'year' ? decreaseYear : decreaseMonth}
                disabled={
                  type === 'year'
                    ? prevYearButtonDisabled
                    : prevMonthButtonDisabled
                }
              >
                <img
                  src={
                    process.env.PUBLIC_URL +
                    '/assets/icons/icon-calendar-left-arrow.png'
                  }
                  alt=""
                />
              </button>
            )}

            {/* year change select */}
            {type !== 'time' && type !== 'year' && (
              <div className="d-flex justify-content-between">
                <select
                  className="form-select year"
                  value={
                    typeof date === 'string'
                      ? Number(moment(date).format('YYYY'))
                      : date.getFullYear()
                  }
                  onChange={yearChangeHandler}
                >
                  {/*{yearOption().map((el: number) => (*/}
                  {/*  <option value={el} hidden={el > moment().toDate().getFullYear() + 10}>*/}
                  {/*    {el}*/}
                  {/*  </option>*/}
                  {/*))}*/}
                  {yearOption}
                </select>
                <span>년</span>
              </div>
            )}

            {/* year datepicker, year range text */}
            {type === 'year' && (
              <div>
                {getYearGroup().groupStart} - {getYearGroup().groupEnd}
              </div>
            )}

            {/* month change select */}
            {type !== 'time' && type !== 'year' && (
              <div className="d-flex justify-content-between">
                <select
                  className="form-select month"
                  value={
                    typeof date === 'string'
                      ? Number(moment(date).format('MM'))
                      : date.getMonth()
                  }
                  onChange={monthChangeHandler}
                >
                  {/*{monthOption().map((el: number) => (*/}
                  {/*  <option value={el - 1}>{el}</option>*/}
                  {/*))}*/}
                  {monthOption}
                </select>
                <span>월</span>
              </div>
            )}

            {/* increase month button */}
            {type !== 'time' && (
              <button
                className="btn btn-default btn_calendar_nav"
                onClick={type === 'year' ? increaseYear : increaseMonth}
                disabled={
                  type === 'year'
                    ? nextYearButtonDisabled
                    : nextMonthButtonDisabled
                }
              >
                <img
                  src={
                    process.env.PUBLIC_URL +
                    '/assets/icons/icon-calendar-right-arrow.png'
                  }
                  alt=""
                />
              </button>
            )}
          </div>
        );
      }}
    />
  );
}
