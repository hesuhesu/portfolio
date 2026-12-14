import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { PostV1PromSchListForm } from "../../../../interface/stamp_advancement_management";
import { useModal } from "../../../../common/hooks/useModal";
import DeleteScheduleModal from "../mod/DeleteScheduleModal";
import RegisterScheduleModal from "../mod/RegisterScheduleModal";
import { showToastAtom } from "../../../../common/state";
import { useSetAtom } from "jotai";

const weekdaysShort = ["일", "월", "화", "수", "목", "금", "토"];

interface YMD {
    year: number;
    month: number;
    date: number;
}

const MonthCalendar = ({ setMode,
    postV1PromSchList,
    year,
    setYear,
    month,
    setMonth
}: {
    setMode: (data: string) => void;
    postV1PromSchList: PostV1PromSchListForm;
    year: number;
    setYear: (value: number | ((prev: number) => number)) => void;
    month: number;
    setMonth: (value: number | ((prev: number) => number)) => void;
}) => {
    const { handleModal } = useModal();
    const showToast = useSetAtom(showToastAtom);
    const [promotionDates, setPromotionDates] = useState<YMD[]>([]);
    const [selectedDate, setSelectedDate] = useState<YMD | null>(null);

    useEffect(() => {
        if (!postV1PromSchList) return;

        const filtered = postV1PromSchList.sch_list
            ?.map((item) => {
                const date = dayjs(item.PROM_SCH_YMD);
                return {
                    year: date.year(),
                    month: date.month(), // 0-based
                    date: date.date(),
                };
            })
            .filter((item) => item.year === year && item.month === month); // ✅ year + month 일치하는 것만

        setPromotionDates(filtered ?? []);
    }, [postV1PromSchList, year, month]); // ✅ year, month도 의존성 추가

    const startOfMonth = dayjs(new Date(year, month, 1));
    const startDay = startOfMonth.day();
    const daysInMonth = startOfMonth.daysInMonth();

    const prevMonth = month === 0 ? 11 : month - 1;
    const prevYear = month === 0 ? year - 1 : year;
    const daysInPrevMonth = dayjs(new Date(prevYear, prevMonth + 1, 0)).date();

    const totalCells = 42; // 6 weeks
    const daysArray = [];

    // Fill previous month
    for (let i = startDay - 1; i >= 0; i--) {
        daysArray.push({
            day: daysInPrevMonth - i,
            currentMonth: false,
            date: dayjs(new Date(prevYear, prevMonth, daysInPrevMonth - i)),
        });
    }

    // Fill current month
    for (let i = 1; i <= daysInMonth; i++) {
        daysArray.push({
            day: i,
            currentMonth: true,
            date: dayjs(new Date(year, month, i)),
        });
    }

    // Fill next month
    const nextCount = totalCells - daysArray.length;
    for (let i = 1; i <= nextCount; i++) {
        const nextMonth = month === 11 ? 0 : month + 1;
        const nextYear = month === 11 ? year + 1 : year;
        daysArray.push({
            day: i,
            currentMonth: false,
            date: dayjs(new Date(nextYear, nextMonth, i)),
        });
    }

    const handlePrevMonth = () => {
        setSelectedDate(null); // 추가
        if (month === 0) {
            setMonth(11);
            setYear((y) => y - 1);
        } else {
            setMonth((m) => m - 1);
        }
    };

    const handleNextMonth = () => {
        setSelectedDate(null); // 추가
        if (month === 11) {
            setMonth(0);
            setYear((y) => y + 1);
        } else {
            setMonth((m) => m + 1);
        }
    };

    const isSameDate = (date1: string | dayjs.Dayjs, date2: string | dayjs.Dayjs) =>
        dayjs(date1).isSame(dayjs(date2), "day");

    const today = dayjs();

    const handleClickDate = () => {
        if (!selectedDate) {
            showToast({
                string: '날짜를 선택 후 저장해주세요.',
                type: 1
            })
            return;
        }

        const existsSameYearMonth = promotionDates.some(
            (item) =>
                item.year === selectedDate?.year &&
                item.month === selectedDate?.month
        );

        const dateObj = dayjs(`${selectedDate.year}-${selectedDate.month + 1}-${selectedDate.date}`);


        if (existsSameYearMonth) { // 동일한 년도와 월이 존재한다면
            handleModal({
                isOpen: true,
                noHeader: true,
                modalSize: 'md',
                className: 'pm_deletion_popup',
                contents: <RegisterScheduleModal mode={0} date={dateObj.format('YYYY-MM-DD')} />,
                type: ''
            })
        }
        else {
            handleModal({
                isOpen: true,
                noHeader: true,
                modalSize: 'md',
                className: 'pm_deletion_popup',
                contents: <RegisterScheduleModal mode={1} date={dateObj.format('YYYY-MM-DD')} />,
                type: ''
            })
        }
    }

    const handleDeleteDate = (date: string) => {
        handleModal({
            isOpen: true,
            noHeader: true,
            modalSize: 'md',
            className: 'pm_deletion_popup',
            contents: <DeleteScheduleModal date={date} />,
            type: ''
        })
    }

    return <>
        <div className="full_calendar_main schedule_management_screen">
            <div className="schedule_management_screen_left">
                <div className="calender_box_header_middle">
                    <button onClick={handlePrevMonth} className="calender_box_next_prev_btn">
                        <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/prev_icon.png`}
                        />
                    </button>
                    <h2 className="calender_year_heading">{month + 1} 월 일정 상세</h2>
                    <button onClick={handleNextMonth} className="calender_box_next_prev_btn">
                        <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/next_icon.png`}
                        />
                    </button>
                </div>


                {promotionDates?.length > 0 ? (
                    <div className="full_calendar_date_details">{
                        promotionDates.map((date, index) => {
                            const dateObj = dayjs(`${date.year}-${date.month + 1}-${date.date}`);
                            return (
                                <div className="full_calendar_date_detail_li" key={index}>
                                    <div className="full_calendar_date_detail_box">
                                        <h2>[승급심사일] {dateObj.format('YYYY')}년 {dateObj.format('MM')}월 {dateObj.format('DD')}일</h2>
                                        <div className="full_calendar_date_detail_text">
                                            <div className="calender_action_color_info">
                                                <div className="calender_action_color_dot bg_blue"></div>
                                                <h4>심사일정</h4>
                                            </div>
                                            <div className="date_calendar_with_icon">
                                                <div className="date_calendar_icon">
                                                    <img
                                                        alt=""
                                                        src={`${import.meta.env.VITE_URL_PATH}/assets/icons/calander_icon.svg`}
                                                    />
                                                </div>
                                                <h4>{dateObj.format('YYYY.MM.DD')}</h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })
                    }</div>
                ) : (
                    <div className="schedule_management_screen_left_content" >
                        <div className="no_schedule">
                            <div className="no_schedule_icon">
                                <img
                                    alt=""
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/no_schedule_icon.png`}
                                />
                            </div>
                            <h4>일정이 없습니다.</h4>
                        </div>
                    </div>
                )}

            </div>

            <div className="schedule_management_screen_right">
                <div className="calender_header">
                    <h2>승급 일정 조회 및 등록</h2>
                    <div className="custom_popup_detail_text mb-0">
                        <p>
                            날짜를 선택한 후 ‘저장’을 클릭하시면 승급일이 저장됩니다. <br />
                            이미 등록된 승급일을 선택하시고 해지 버튼을 클릭하시면 승급일이 해제됩니다.
                        </p>
                    </div>
                </div>

                <div className="schedule_management_calender_box">
                    <div className="calender_box_header">
                        <div className="calender_box_header_left">
                            <button className="all_btn light_blue_btn">월</button>
                            <button className="all_btn ml8" onClick={() => setMode('year')}>년</button>
                        </div>
                        <div className="calender_box_header_middle">
                            <button onClick={handlePrevMonth} className="calender_box_next_prev_btn">


                                <img
                                    alt=""
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/prev_icon.png`}
                                />
                            </button>
                            <h2 className="calender_year_heading">{year}년 {month + 1}월</h2>
                            <button onClick={handleNextMonth} className="calender_box_next_prev_btn">

                                <img
                                    alt=""
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/next_icon.png`}
                                />
                            </button>
                        </div>
                        <div className="calender_box_header_right">
                            <button className="all_btn blue_btn" onClick={handleClickDate}>저장</button>
                        </div>
                    </div>

                    {/* Calendar */}
                    <div className="calendar_boxes_main">
                        <div className="calendar-grid">
                            {weekdaysShort.map((d, i) => (
                                <div key={i} className="day-header">{d}</div>
                            ))}

                            {daysArray.map(({ day, currentMonth, date }, index) => {
                                const columnIndex = index % 7;
                                const isLastColumn = (index + 1) % 7 === 0;
                                const isLastRow = index >= daysArray.length - 7;
                                const isToday = isSameDate(date, today);
                                const isSelected = selectedDate &&
                                    isSameDate(date, dayjs(new Date(selectedDate.year, selectedDate.month, selectedDate.date)));
                                const isPromotion = promotionDates.some(p =>
                                    p.year === date.year() &&
                                    p.month === date.month() &&
                                    p.date === date.date()
                                );

                                return (
                                    <div
                                        key={index}
                                        className={`day-cell 
                                                    ${!currentMonth ? "dimmed" : ""}
                                                    ${columnIndex === 0 ? "sunday" : ""}
                                                    ${isToday ? "today" : ""}
                                                    ${isSelected ? "selected" : ""}
                                                    ${isPromotion ? "promotion" : ""}
                                                    ${isLastColumn ? "last-column" : ""}
                                                    ${isLastRow ? "last-row" : ""}
                                                `}
                                        onClick={() => {
                                            if (isPromotion) {
                                                handleDeleteDate(`${dayjs(date).format('YYYY-MM-DD')}`);
                                                return;
                                            }
                                            if (currentMonth || isToday) {
                                                setSelectedDate({ year: date.year(), month: date.month(), date: date.date() });
                                            }
                                        }}
                                    >
                                        {day}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div></>
}

export default MonthCalendar;