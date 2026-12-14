export interface SingleDatepickerType {
  format?: 'date' | 'datetime-local' | 'year' | 'month' | 'time';
  onChange?: (date: string) => any;
  value?: string;
  wrapperClassName?: string;
  className?: string;
  max?: string;
  min?: string;
  placeholder?: string;
  showIcon?: boolean;
  disabled?: boolean;
  dateLimit?: boolean;
}

export interface RangeDatepickerType {
  format?: 'date' | 'datetime-local' | 'year' | 'month' | 'time';
  rangeWrapperClassName?: string;
  showIcon?: boolean;
  onChange?: (date: string) => any;
  value?: string;
  wrapperClassName?: string;
  className?: string;
  placeholder?: string;
  min?: string;
  wrapperClassNameEnd?: string;
  classNameEnd?: string;
  onChangeEnd?: (date: string) => any;
  valueEnd?: string;
  placeholderEnd?: string;
  maxEnd?: string;
}

export interface DefaultDatepickerType {
  format?: 'date' | 'datetime-local' | 'year' | 'month' | 'time';
  onChange?: (date: string) => any;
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
  dateLimit?: boolean;
}
