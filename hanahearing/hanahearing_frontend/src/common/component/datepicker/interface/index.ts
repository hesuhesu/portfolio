export interface SingleDatepickerType {
  format?: 'date' | 'datetime-local' | 'year' | 'month' | 'time';
  onChange?: (date: string | null) => any;
  value?: string;
  wrapperClassName?: string;
  className?: string;
  max?: string;
  min?: string;
  placeholder?: string;
  showIcon?: boolean;
  disabled?: boolean;
  timeIntervals?: number;
  filterTime?: (time: Date) => boolean;
  tabIndex?: number;
}

export interface RangeDatepickerType {
  format?: 'date' | 'datetime-local' | 'year' | 'month' | 'time';
  rangeWrapperClassName?: string;
  showIcon?: boolean;
  onChange?: (date: string | null) => any;
  value?: string;
  wrapperClassName?: string;
  className?: string;
  placeholder?: string;
  max?: string;
  min?: string;
  wrapperClassNameEnd?: string;
  classNameEnd?: string;
  onChangeEnd?: (date: string | null) => any;
  valueEnd?: string;
  placeholderEnd?: string;
  maxEnd?: string;
  minEnd?: string;
  disabled?: boolean;
  disabledEnd?: boolean;
  timeIntervals?: number;
  timeIntervalsEnd?: number;
  filterTime?: (time: Date) => boolean;
  filterTimeEnd?: (time: Date) => boolean;
  mode?: string;
  showButtons?: boolean;
  /** 시작·종료 입력 공통 tabIndex (일괄적용 행 등에서 Tab 제외 시 -1) */
  tabIndex?: number;
}

export interface DefaultDatepickerType {
  format?: 'date' | 'datetime-local' | 'year' | 'month' | 'time';
  onChange?: (date: string | null) => any;
  value?: string;
  wrapperClassName?: string;
  className?: string;
  max?: string;
  min?: string;
  placeholder?: string;
  showIcon?: boolean;

  selectedDate: Date | null;
  setSelectedDate: React.Dispatch<React.SetStateAction<Date | null>>;
  selectsStart?: boolean;
  selectsEnd?: boolean;
  startDate?: Date | null;
  endDate?: Date | null;
  disabled?: boolean;

  timeIntervals?: number;
  filterTime?: (time: Date) => boolean;
  tabIndex?: number;
}
