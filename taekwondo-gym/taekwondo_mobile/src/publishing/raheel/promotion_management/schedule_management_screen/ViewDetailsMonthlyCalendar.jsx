import React, { useState } from "react";
import dayjs from "dayjs";
import "dayjs/locale/ko";
dayjs.locale("ko");

const weekdaysShort = ["일", "월", "화", "수", "목", "금", "토"];

function MonthlyCalendar() {
    const today = dayjs();
    const [year, setYear] = useState(today.year());
    const [month, setMonth] = useState(today.month());
    const [selectedDate, setSelectedDate] = useState(null);

    const promotionDates = [
        { year: 2025, month: 4, date: 25 },
    ];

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
        if (month === 0) {
            setMonth(11);
            setYear((y) => y - 1);
        } else {
            setMonth((m) => m - 1);
        }
    };

    const handleNextMonth = () => {
        if (month === 11) {
            setMonth(0);
            setYear((y) => y + 1);
        } else {
            setMonth((m) => m + 1);
        }
    };

    const isSameDate = (date1, date2) => date1.isSame(date2, "day");

    return (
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

                <div className="full_calendar_date_details">
                    <div className="full_calendar_date_detail_li">
                        <div className="full_calendar_date_detail_box">
                            <h2>[승급심사일] 2025년 04월 29일</h2>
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
                                    <h4>2025.04.29</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="full_calendar_date_detail_li">
                        <div className="full_calendar_date_detail_box">
                            <h2>일정 리스트 내용</h2>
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
                                    <h4>2025.04.29</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="full_calendar_date_detail_li">
                        <div className="full_calendar_date_detail_box">
                            <h2>일정 리스트 내용</h2>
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
                                    <h4>2025.04.29</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="full_calendar_date_detail_li">
                        <div className="full_calendar_date_detail_box">
                            <h2>일정 리스트 내용</h2>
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
                                    <h4>2025.04.29</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="full_calendar_date_detail_li">
                        <div className="full_calendar_date_detail_box">
                            <h2>일정 리스트 내용</h2>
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
                                    <h4>2025.04.29</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="full_calendar_date_detail_li">
                        <div className="full_calendar_date_detail_box">
                            <h2>일정 리스트 내용</h2>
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
                                    <h4>2025.04.29</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="full_calendar_date_detail_li">
                        <div className="full_calendar_date_detail_box">
                            <h2>일정 리스트 내용</h2>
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
                                    <h4>2025.04.29</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="full_calendar_date_detail_li">
                        <div className="full_calendar_date_detail_box">
                            <h2>일정 리스트 내용</h2>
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
                                    <h4>2025.04.29</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="full_calendar_date_detail_li">
                        <div className="full_calendar_date_detail_box">
                            <h2>일정 리스트 내용</h2>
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
                                    <h4>2025.04.29</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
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
                            <button className="all_btn ml8">년</button>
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
                            <button className="all_btn blue_btn">저장</button>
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
                                            if (currentMonth) {
                                                setSelectedDate({ year, month, date: day });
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
        </div>
    );
}

export default MonthlyCalendar;
