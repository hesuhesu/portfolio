import { AnimatePresence, motion } from 'framer-motion';
import React, { useMemo, useState } from 'react';
import CustomSelectC from '../selectbox/CustomSelectC';

type Props = {
  onSelect?: (date: string) => void;
  initialDate?: Date;
  minDate?: Date;
  maxDate?: Date;
};

const formatDate = (date: Date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const isSameDate = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const CustomCalendar: React.FC<Props> = ({
  onSelect,
  initialDate,
  minDate,
  maxDate,
}) => {
  const today = new Date();

  const [current, setCurrent] = useState<Date>(
    initialDate ? new Date(initialDate) : new Date(),
  );
  const [selected, setSelected] = useState<Date | null>(
    initialDate ? new Date(initialDate) : null,
  );

  const year = current.getFullYear();
  const month = current.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const days = useMemo(() => {
    const startWeek = firstDay.getDay();
    const totalDays = lastDay.getDate();
    const arr: (Date | null)[] = [];

    for (let i = 0; i < startWeek; i++) arr.push(null);
    for (let d = 1; d <= totalDays; d++) {
      arr.push(new Date(year, month, d));
    }

    return arr;
  }, [year, month]);

  const changeMonth = (offset: number) => {
    setCurrent(new Date(year, month + offset, 1));
  };

  const handleSelect = (date: Date) => {
    if (minDate && date < minDate) return;
    if (maxDate && date > maxDate) return;

    setSelected(date);
    onSelect?.(formatDate(date));
  };

  const isDisabled = (date: Date) => {
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    return false;
  };

  const yearOptions = Array.from({ length: 21 }, (_, i) => {
    const y = year - 10 + i;
    return {
      value: String(y),
      label: `${y}년`,
    };
  });

  return (
    <div
      style={{
        width: '100%',
        minWidth: 400,
        minHeight: 410,
        margin: '0 auto',
        padding: 20,
        borderRadius: 20,
        background: '#fff',
        boxShadow: '10px rgba(0,0,0,0.8)',
      }}
    >
      {/* header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 14,
        }}
      >
        <button onClick={() => changeMonth(-1)} style={navBtnStyle}>
          ◀
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {/* <select
            value={year}
            onChange={(e) =>
              setCurrent(new Date(Number(e.target.value), month, 1))
            }
            style={{
              border: '1px solid #ddd',
              borderRadius: 8,
              padding: '4px 8px',
            }}
          >
            {yearOptions.map((y) => (
              <option key={y} value={y}>
                {y}년
              </option>
            ))}
          </select> */}
          <CustomSelectC
            options={yearOptions}
            value={String(year)}
            onSelect={(v) => setCurrent(new Date(Number(v), month, 1))}
            placeholder={`${year}년`}
          />

          <span className='w-50px' style={{ fontWeight: 600, fontSize: 18 }}>
            {month + 1}월
          </span>
        </div>

        <button onClick={() => changeMonth(1)} style={navBtnStyle}>
          ▶
        </button>
      </div>

      {/* week */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7,1fr)',
          textAlign: 'center',
          fontSize: 13,
          color: '#888',
          marginBottom: 8,
        }}
      >
        {['일', '월', '화', '수', '목', '금', '토'].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {/* days */}
      <AnimatePresence mode='wait'>
        <motion.div
          key={`${year}-${month}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7,1fr)',
            gap: 6,
          }}
        >
          {days.map((date, idx) => {
            if (!date) return <div key={idx} />;

            const disabled = isDisabled(date);
            const isSelected = selected && isSameDate(date, selected);
            const isToday = isSameDate(date, today);

            return (
              <button
                key={idx}
                disabled={disabled}
                onClick={() => handleSelect(date)}
                style={{
                  height: 36,
                  borderRadius: 12,
                  border: isToday ? '1px solid #2563eb' : 'none',
                  background: isSelected ? '#2563eb' : 'transparent',
                  color: disabled ? '#ccc' : isSelected ? '#fff' : '#000',
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                {date.getDate()}
              </button>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {selected && (
        <div
          style={{
            marginTop: 16,
            textAlign: 'center',
            fontSize: 14,
            color: '#666',
          }}
        >
          선택한 날짜:
          <span style={{ fontWeight: 600, marginLeft: 6 }}>
            {formatDate(selected)}
          </span>
        </div>
      )}
    </div>
  );
};

const navBtnStyle: React.CSSProperties = {
  padding: '6px 10px',
  borderRadius: 8,
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
};

export default CustomCalendar;
