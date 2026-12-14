import { useState, useMemo, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

type AttendanceCalendarProps = {
    presentDates?: string[];
    absentDates?: string[];
    today?: string;
    onClickDate?: (selectedDates: string[]) => void;
    setMonth?: (monthStr: string) => void;
    selectedDates: string[];
    setSelectedDates: React.Dispatch<React.SetStateAction<string[]>>;
    registerDate: string;
};

const AttendanceCalendar = ({
    
    presentDates = [],
    absentDates = [],
    today = dayjs().format('YYYY-MM-DD'),
    onClickDate,
    setMonth,
    selectedDates,
    setSelectedDates,
    registerDate,
}: AttendanceCalendarProps) => {

    const { t, i18n } = useTranslation();

    useEffect(() => {
        dayjs.locale(i18n.language === 'ko' ? 'ko' : 'en');
    }, [i18n.language]);
    
    const [view, setView] = useState<'month' | 'year' | 'decade' | 'century'>('month');
    const [activeStartDate, setActiveStartDate] = useState<Date>(new Date());

    const calculatedAbsentDates = useMemo(() => {
        const daysBetween = dayjs(today).diff(registerDate, 'day');
        const absent: string[] = [];
        for (let i = 0; i <= daysBetween; i++) {
            const date = dayjs(registerDate).add(i, 'day').format('YYYY-MM-DD');
            if (!presentDates.includes(date)) {
                absent.push(date);
            }
        }
        return absent;
    }, [registerDate, today, presentDates]);

    const toggleDate = (dateStr: string) => {
        setSelectedDates(prevSelected => {
            const isSelected = prevSelected.includes(dateStr);
            const newSelected = isSelected
                ? prevSelected.filter(d => d !== dateStr)
                : [...prevSelected, dateStr];

            // 즉시 콜백 호출
            setTimeout(() => {
                onClickDate?.(newSelected);
            }, 0);

            return newSelected;
        });
    };

    const handleClickDay = (value: Date) => {
        const dateStr = dayjs(value).format('YYYY-MM-DD');
        if (dayjs(dateStr).isAfter(today) || dayjs(dateStr).isBefore(registerDate)) return;
        toggleDate(dateStr); // 클릭 시 상태 반영
    };

    const handleClickMonth = (value: Date) => {
        const monthStr = dayjs(value).format('YYYY-MM');
        setMonth?.(monthStr);
        setActiveStartDate(value);
        setSelectedDates([]); // 선택된 날짜 초기화
        setView('month');
    };

    const handleActiveStartDateChange = ({ activeStartDate, view }: { activeStartDate: Date | null; view: any }) => {
        if (!activeStartDate) return;

        setActiveStartDate(activeStartDate);
        setView(view);

        // month view로 변경될 때만 월 정보 업데이트
        if (view === 'month') {
            const monthStr = dayjs(activeStartDate).format('YYYY-MM');
            setMonth?.(monthStr);
        }
    };

    const tileDisabled = ({ date }: { date: Date }) => {
        // 'month' 뷰에서만 날짜 비활성화 처리
        if (view !== 'month') return false;

        const dateStr = dayjs(date).format('YYYY-MM-DD');
        const tileMonth = dayjs(date).format('YYYY-MM');
        const currentMonth = dayjs(activeStartDate).format('YYYY-MM');

        const isFuture = dayjs(dateStr).isAfter(today);
        const isBeforeRegister = dayjs(dateStr).isBefore(dayjs(registerDate).startOf('day'));

        // 오늘 이후에 현재 달이 아니면 비활성화
        if (isFuture && tileMonth === currentMonth) return true;
        return isBeforeRegister;
    };

    // tileClassName 함수 내 수정
    const tileClassName = ({ date }: { date: Date }) => {
        if (view !== 'month') return '';

        const dateStr = dayjs(date).format('YYYY-MM-DD');
        const classes: string[] = [];

        const currentMonth = dayjs(activeStartDate).format('YYYY-MM');
        const tileMonth = dayjs(date).format('YYYY-MM');

        const isSelected = selectedDates.includes(dateStr);
        const isToday = dateStr === today;
        const isPresent = presentDates.includes(dateStr);
        const isAbsent = calculatedAbsentDates.includes(dateStr);
        const isSunday = dayjs(date).day() === 0;

        if (tileMonth !== currentMonth) {
            classes.push('not-this-month gray-border gray-font');
            return classes.join(' ');
        }

        if (isSelected) classes.push('tile-selected blue-border');
        if (isToday) {
            classes.push('tile-today');
            if (isPresent) classes.push('tile-present gray-border');
        } else {
            if (isPresent) classes.push('tile-present gray-border');
            else if (isAbsent) classes.push('tile-absent gray-border sunday-red');
        }

        // ✅ 일요일 색상 적용 (현재 달만)
        if (isSunday) {
            classes.push('sunday-red');
        }

        return classes.join(' ');
    };

    


    return (
        <Calendar
            onClickDay={handleClickDay}
            onClickMonth={handleClickMonth}
            onActiveStartDateChange={handleActiveStartDateChange}
            view={view}
            activeStartDate={activeStartDate}
            tileClassName={tileClassName}
            tileDisabled={tileDisabled}
            defaultView="month"
            minDetail="decade"
            maxDetail="month"
            className="custom-calendar"
            formatShortWeekday={(_, date) => dayjs(date).format('dd')} 
            formatMonthYear={(_, date) => 
                i18n.language === 'ko' 
                ? dayjs(date).format('YYYY년 MM월')
                : dayjs(date).format('MMMM YYYY') // ex: July 2025
            
            }
            formatDay={(_, date) => 
                i18n.language === 'ko' 
                ? `${dayjs(date).format('D')}일` 
                : dayjs(date).format('D') // 영어는 단위 없이 숫자만
            }
        />
    );
};

export default AttendanceCalendar;
