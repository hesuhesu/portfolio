import React, { useState, useEffect } from 'react';

interface RangeTimepickerProps {
  valueStart?: string;
  valueEnd?: string;
  onChangeStart?: (time: string) => void;
  onChangeEnd?: (time: string) => void;
  classNameStart?: string;
  classNameEnd?: string;
  disabled?: boolean;
  minStart?: string;
  maxEnd?: string;
  step?: number;
}

export default function RangeTimepicker({
  valueStart = '',
  valueEnd = '',
  onChangeStart = () => {},
  onChangeEnd = () => {},
  classNameStart = '',
  classNameEnd = '',
  disabled = false,
  minStart,
  maxEnd,
  step = 1800,
}: RangeTimepickerProps) {
  const [startTime, setStartTime] = useState(valueStart);
  const [endTime, setEndTime] = useState(valueEnd);

  useEffect(() => {
    setStartTime(valueStart);
  }, [valueStart]);

  useEffect(() => {
    setEndTime(valueEnd);
  }, [valueEnd]);

  const handleStartChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setStartTime(val);
    onChangeStart(val);
  };

  const handleEndChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setEndTime(val);
    onChangeEnd(val);
  };

  return (
    <div className="datepicker-headertop frm_field input_date">
      <input
        type="time"
        className={`form-control ${classNameStart}`}
        value={startTime}
        onChange={handleStartChange}
        disabled={disabled}
        min={minStart}
        step={step}
      />
      <span className="txt_range">~</span>
      <input
        type="time"
        className={`form-control ${classNameEnd}` + ' me-0'}
        value={endTime}
        onChange={handleEndChange}
        disabled={disabled}
        max={maxEnd}
        step={step}
      />
    </div>
  );
}
