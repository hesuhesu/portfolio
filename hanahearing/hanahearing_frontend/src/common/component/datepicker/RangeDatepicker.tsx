import { RangeDatepickerType } from './interface';
import Datepicker from './Datepicker';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';

// 포맷별 출력 형식 통합 헬퍼 함수
const formatOutput = (format: string, date: Date): string => {
  switch (format) {
    case 'datetime-local':
      return dayjs(date).format('YYYY-MM-DDTHH:mm:00');
    case 'date':
      return dayjs(date).format('YYYY-MM-DD');
    case 'time':
      return dayjs(date).format('HH:mm:00');
    case 'year':
      return dayjs(date).format('YYYY');
    case 'month':
      return dayjs(date).format('YYYY-MM');
    default:
      return dayjs(date).format('YYYY-MM-DD');
  }
};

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
 * @param mode - "A" | "B" -> "A": 현재 단위 자동 적용 모드 , "B": 1,3,6 개월 전으로 반영하는 모드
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
  max,
  min,
  timeIntervals,

  onChangeEnd = () => {},
  valueEnd,
  wrapperClassNameEnd = '',
  classNameEnd = '',
  placeholderEnd,
  maxEnd,
  minEnd,
  disabled,
  disabledEnd,
  timeIntervalsEnd,
  mode = 'A',
  showButtons = false,
  tabIndex,
}: RangeDatepickerType) {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  useEffect(() => {
    setStartDate(value ? dayjs(value).toDate() : null);
  }, [value]);

  useEffect(() => {
    setEndDate(valueEnd ? dayjs(valueEnd).toDate() : null);
  }, [valueEnd]);

  // const filterTimeStart = (time: Date) => {
  //   if (startDate && endDate && dayjs(startDate).isSame(endDate, 'date')) {
  //     return time.getTime() < endDate.getTime();
  //   }
  //   return true;
  // };
  //
  // const filterTimeEnd = (time: Date) => {
  //   if (startDate && endDate && dayjs(startDate).isSame(endDate, 'date')) {
  //     return time.getTime() > startDate.getTime();
  //   }
  //   return true;
  // };

  const handleChange = (date: string | null | undefined) => {
    if (date == null || String(date).trim() === '' || !dayjs(date).isValid()) {
      setStartDate(null);
      onChange('');
      return;
    }

    let newStart: Date;

    // if (format === 'datetime-local') {
    //   // 시간 포함 모드: 사용자 선택 유지
    //   newStart = dayjs(date).toDate();

    //   // timeIntervals 적용 시 반올림
    //   if (timeIntervals) {
    //     const minutes = dayjs(newStart).minute();
    //     const rounded = Math.floor(minutes / timeIntervals) * timeIntervals;
    //     newStart = dayjs(newStart).minute(rounded).second(0).toDate();
    //   }

    //   // endDate와 같은 시간인지 체크
    //   if (endDate && dayjs(newStart).isSame(endDate)) {
    //     // 같으면 timeInterval만큼 이전으로
    //     newStart = dayjs(newStart)
    //       .subtract(timeIntervals || 1, 'minute')
    //       .toDate();
    //   }
    // }
    if (format === 'datetime-local') {
      newStart = dayjs(date).toDate();

      // timeIntervals 반올림
      const interval = timeIntervals || 30;
      const minutes = dayjs(newStart).minute();
      const rounded = Math.floor(minutes / interval) * interval;
      newStart = dayjs(newStart).minute(rounded).second(0).toDate();

      // endDate를 자동으로 최소 30분 뒤로 설정
      const autoEnd = dayjs(newStart).add(30, 'minute').toDate();
      setEndDate(autoEnd);
      onChangeEnd(formatOutput(format, autoEnd));
    } else if (format === 'date') {
      // 날짜만 모드: 항상 00:00:00
      newStart = dayjs(date).startOf('day').toDate();
    } else if (format === 'time') {
      // 시간만 모드: 오늘 날짜 + 선택 시간
      const time = dayjs(date);
      newStart = dayjs()
        .hour(time.hour())
        .minute(time.minute())
        .second(0)
        .toDate();

      if (timeIntervals) {
        const rounded =
          Math.floor(time.minute() / timeIntervals) * timeIntervals;
        newStart = dayjs(newStart).minute(rounded).toDate();
      }
    } else {
      // 기타 format (year, month)
      newStart = dayjs(date).toDate();
    }

    // startDate가 endDate보다 크면 endDate도 startDate로 맞춤
    if (endDate && dayjs(newStart).isAfter(endDate)) {
      setEndDate(newStart);
      onChangeEnd(formatOutput(format, newStart));
    }

    setStartDate(newStart);
    onChange(formatOutput(format, newStart));
  };

  /** 시작과 동일: 비움·null·파싱 불가 시 종료일 클리어 후 부모에 빈 문자열 전달(null API 매핑용) */
  const handleChangeEnd = (date: string | null | undefined) => {
    if (date == null || String(date).trim() === '' || !dayjs(date).isValid()) {
      setEndDate(null);
      onChangeEnd('');
      return;
    }

    let newEnd: Date;

    // if (format === 'datetime-local') {
    //   // 시간 포함 모드
    //   newEnd = dayjs(date).toDate();

    //   // timeIntervalsEnd 적용
    //   if (timeIntervalsEnd || timeIntervals) {
    //     const interval = timeIntervalsEnd || timeIntervals || 1;
    //     const minutes = dayjs(newEnd).minute();
    //     const rounded = Math.ceil(minutes / interval) * interval;
    //     newEnd = dayjs(newEnd)
    //       .minute(rounded % 60)
    //       .second(0)
    //       .toDate();
    //     if (rounded >= 60) {
    //       newEnd = dayjs(newEnd)
    //         .add(Math.floor(rounded / 60), 'hour')
    //         .toDate();
    //     }
    //   }

    //   // startDate와 같거나 이전인지 체크
    //   if (
    //     startDate &&
    //     (dayjs(newEnd).isSame(startDate) || dayjs(newEnd).isBefore(startDate))
    //   ) {
    //     // 최소한 timeInterval만큼 이후로
    //     const interval = timeIntervalsEnd || timeIntervals || 1;
    //     newEnd = dayjs(startDate).add(interval, 'minute').toDate();
    //   }
    // }
    if (format === 'datetime-local') {
      newEnd = dayjs(date).toDate();

      const interval = timeIntervalsEnd || timeIntervals || 30;
      const minutes = dayjs(newEnd).minute();
      const rounded = Math.ceil(minutes / interval) * interval;
      newEnd = dayjs(newEnd)
        .minute(rounded % 60)
        .second(0)
        .toDate();
      if (rounded >= 60) {
        newEnd = dayjs(newEnd)
          .add(Math.floor(rounded / 60), 'hour')
          .toDate();
      }

      // 최소 30분 조건 체크
      if (
        startDate &&
        dayjs(newEnd).isBefore(dayjs(startDate).add(30, 'minute'))
      ) {
        // 조건 미충족 시, startDate + 30분으로 강제 보정
        newEnd = dayjs(startDate).add(30, 'minute').toDate();
      }

      setEndDate(newEnd);
      onChangeEnd(formatOutput(format, newEnd));
      return;
    } else if (format === 'date') {
      // 날짜만 모드: 항상 23:59:59
      newEnd = dayjs(date).endOf('day').toDate();
    } else if (format === 'time') {
      // 시간만 모드
      const time = dayjs(date);
      newEnd = dayjs()
        .hour(time.hour())
        .minute(time.minute())
        .second(59)
        .toDate();

      if (timeIntervalsEnd || timeIntervals) {
        const interval = timeIntervalsEnd || timeIntervals || 1;
        const rounded = Math.ceil(time.minute() / interval) * interval;
        newEnd = dayjs(newEnd)
          .minute(rounded % 60)
          .toDate();
        if (rounded >= 60) {
          newEnd = dayjs(newEnd)
            .add(Math.floor(rounded / 60), 'hour')
            .toDate();
        }
      }
    } else {
      // 기타 format (year, month)
      newEnd = dayjs(date).toDate();
    }

    // endDate가 startDate보다 작으면 startDate도 endDate로 맞춤
    if (startDate && dayjs(newEnd).isBefore(startDate)) {
      setStartDate(newEnd);
      onChange(formatOutput(format, newEnd));
    }

    setEndDate(newEnd);
    onChangeEnd(formatOutput(format, newEnd));
  };

  const handlePresetClick = (monthsAgo: number) => {
    const baseDate = endDate ? dayjs(endDate) : dayjs();
    const newStartDate = baseDate.subtract(monthsAgo, 'month').toDate();
    setStartDate(newStartDate);
    onChange(formatOutput(format, newStartDate));
  };

  const handlePresetClickB = (type: 'monthly' | 'quarter' | 'half') => {
    const base = dayjs(); // 오늘 날짜 기준으로 고정 (endDate 말고!)
    let newStart: dayjs.Dayjs;
    let newEnd: dayjs.Dayjs;

    const currentMonth = base.month();

    switch (type) {
      case 'monthly':
        newStart = base.startOf('month');
        newEnd = base.endOf('month');
        break;

      case 'quarter': {
        const quarterStartMonth = Math.floor(currentMonth / 3) * 3;
        newStart = base.month(quarterStartMonth).startOf('month');
        newEnd = base.month(quarterStartMonth + 2).endOf('month');
        break;
      }

      case 'half': {
        const halfStartMonth = currentMonth < 6 ? 0 : 6;
        newStart = base.month(halfStartMonth).startOf('month');
        newEnd = base.month(halfStartMonth + 5).endOf('month');
        break;
      }

      default:
        return;
    }

    console.log(
      'update data: ',
      newStart.format('YYYY-MM-DD'),
      newEnd.format('YYYY-MM-DD'),
    );
    // state 업데이트
    setStartDate(newStart.toDate());
    setEndDate(newEnd.toDate());

    // 부모에도 전달해서 value / valueEnd 업데이트되도록
    onChange(formatOutput(format, newStart.toDate()));
    onChangeEnd(formatOutput(format, newEnd.toDate()));
  };

  // Datepicker 내부가 직접 setSelectedDate를 호출하여 state를 바꾸는 경우가 있을 수 있으므로,
  // end 쪽에는 '최소 간격' 검증을 넣어 직접 업데이트되는 것을 방지한다.
  const setEndSelectedDateSafe = (d: Date | null) => {
    if (format === 'datetime-local' && startDate && d) {
      const minAllowed = dayjs(startDate).add(30, 'minute');
      if (dayjs(d).isBefore(minAllowed)) {
        // 무시: 사용자가 직접 start+30분 미만값을 고르려고 하면 업데이트 차단(현재 endDate 유지)
        return;
      }
    }
    setEndDate(d);
  };

  return (
    <div className={'frm_field input_date ' + rangeWrapperClassName}>
      <Datepicker
        selectedDate={startDate}
        setSelectedDate={setStartDate}
        format={format}
        onChange={handleChange}
        wrapperClassName={wrapperClassName}
        className={className}
        placeholder={placeholder}
        selectsStart
        startDate={startDate}
        endDate={endDate}
        showIcon={showIcon}
        max={max}
        min={min}
        disabled={disabled}
        timeIntervals={timeIntervals}
        tabIndex={tabIndex}
        // filterTime={filterTimeStart}
      />
      <span className="txt_range"> ~ </span>
      <Datepicker
        selectedDate={endDate}
        setSelectedDate={(d) => {
          if (typeof d === 'function') {
            // If d is an updater function, resolve it first
            setEndSelectedDateSafe(d(endDate));
          } else {
            setEndSelectedDateSafe(d);
          }
        }}
        format={format}
        onChange={handleChangeEnd}
        wrapperClassName={wrapperClassNameEnd}
        className={classNameEnd + ' me-0'}
        placeholder={placeholderEnd}
        selectsEnd
        startDate={startDate}
        endDate={endDate}
        showIcon={showIcon}
        max={maxEnd}
        min={minEnd}
        disabled={disabledEnd}
        timeIntervals={timeIntervalsEnd}
        tabIndex={tabIndex}
        // filterTime={filterTimeEnd}
      />
      {/** 수정된 모드 */}
      {showButtons && mode === 'A' && (
        <div className="d-flex align-items-center gap-8px ms-20px">
          <span
            className="pill_status color-5 w-60px h-34px"
            role="button"
            onClick={() => handlePresetClickB('monthly')}
          >
            매월
          </span>
          <span
            className="pill_status color-5 w-60px h-34px"
            role="button"
            onClick={() => handlePresetClickB('quarter')}
          >
            분기
          </span>
          <span
            className="pill_status color-5 w-60px h-34px"
            role="button"
            onClick={() => handlePresetClickB('half')}
          >
            반기
          </span>
        </div>
      )}
      {/** 기존 모드 */}
      {showButtons && mode === 'B' && (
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
