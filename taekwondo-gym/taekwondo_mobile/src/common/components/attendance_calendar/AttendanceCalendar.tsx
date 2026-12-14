import { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import dayjs from 'dayjs';

type AttendanceCalendarProps = {
    presentDates?: string[];
    absentDates?: string[];
    today?: string;
    onClickDate?: (selectedDates: string[]) => void;
    setMonth?: (monthStr: string) => void;
    selectedDates: string[],
    setSelectedDates: React.Dispatch<React.SetStateAction<string[]>>;
};

const AttendanceCalendar = ({
    presentDates = [],
    absentDates = [],
    today = dayjs().format('YYYY-MM-DD'),
    onClickDate,
    setMonth,
    selectedDates,
    setSelectedDates
}: AttendanceCalendarProps) => {
    const [disabledHighlightDates, setDisabledHighlightDates] = useState<string[]>([]); // ✅ 해제된 날짜 저장

    const toggleDate = (dateStr: string) => {
        setSelectedDates((prev) => {
            const isSelected = prev.includes(dateStr);
            const newSelected = isSelected
                ? prev.filter(d => d !== dateStr)
                : [...prev, dateStr];

            setDisabledHighlightDates((prevDisabled) => {
                if (isSelected) {
                    // 해제하는 경우
                    if (!presentDates.includes(dateStr) && !absentDates.includes(dateStr)) {
                        // 출석/결석이 아닌 날짜만 disabled 리스트에 추가
                        return [...prevDisabled, dateStr];
                    } else {
                        // 출석 or 결석인 경우는 해제하더라도 원래 상태로 복귀
                        return prevDisabled.filter(d => d !== dateStr);
                    }
                } else {
                    // 새로 선택한 경우는 disabled 리스트에서 제거
                    return prevDisabled.filter(d => d !== dateStr);
                }
            });

            onClickDate?.(newSelected);
            return newSelected;
        });
    };

    const handleClickDay = (value: Date) => {
        const dateStr = dayjs(value).format('YYYY-MM-DD');
        toggleDate(dateStr);
    };

    const handleMonthChange = ({ activeStartDate }: { activeStartDate: Date | null }) => {
        if (!activeStartDate) return;
        const monthStr = dayjs(activeStartDate).format('YYYY-MM');
        setMonth?.(monthStr);
    };

    const tileClassName = ({ date }: { date: Date }) => {
        const dateStr = dayjs(date).format('YYYY-MM-DD');

        // ✅ 1. 선택된 날짜면 회색
        if (selectedDates.includes(dateStr)) return 'tile-selected';

        // ✅ 2. 해제된 날짜는 표시 X
        if (disabledHighlightDates.includes(dateStr)) return '';

        // ✅ 3. 오늘
        if (dateStr === today) return 'tile-today';

        // ✅ 4. 출석
        if (presentDates.includes(dateStr)) return 'tile-present';

        // ✅ 5. 결석
        if (absentDates.includes(dateStr)) return 'tile-absent';

        return '';
    };

    return (
        <Calendar
            onClickDay={handleClickDay}
            onActiveStartDateChange={handleMonthChange}
            tileClassName={tileClassName}
            className="custom-calendar"
        />
    );
};

export default AttendanceCalendar;
