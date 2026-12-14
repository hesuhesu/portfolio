import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/ko';
import { PostV1PromSchListForm } from '../../../../interface/stamp_advancement_management';
import { useTranslation } from 'react-i18next';




const months = Array.from({ length: 12 }, (_, i) => i);
// const weekdaysShort = ['일', '월', '화', '수', '목', '금', '토'];

type SelectedDate = { date: number; month: number; year: number } | null;

const YearCalendar = ({
    setMode,
    postV1PromSchList,
    year,
    setYear,
    month,
    setMonth
}:
    {
        setMode: (data: string) => void;
        postV1PromSchList: PostV1PromSchListForm;
        year: number;
        setYear: (value: number | ((prev: number) => number)) => void;
        month: number;
        setMonth: (value: number | ((prev: number) => number)) => void;
    }) => {
    const { t, i18n } = useTranslation();
    const [selectedDate, setSelectedDate] = useState<SelectedDate>(null);
    const [promotionDates, setPromotionDates] = useState<{ year: number; month: number; date: number }[]>([]);
    const today = dayjs();
    const weekdaysShort = [
        t('sun'),
        t('mon'),
        t('tue'),
        t('wed'),
        t('thu'),
        t('fri'),
        t('sat'),
    ];

    useEffect(() => {
        dayjs.locale(i18n.language === 'ko' ? 'ko' : 'en');
    }, [i18n.language]);

    useEffect(() => {
        if (!postV1PromSchList) return;
        const filtered = postV1PromSchList.sch_list
            ?.map((item) => {
                const date = dayjs(item.PROM_SCH_YMD);
                return {
                    year: date.year(),
                    month: date.month(),
                    date: date.date(),
                };
            })
            .filter((item) => item.year === year); // ✅ 현재 year 기준 필터링

        setPromotionDates(filtered);
    }, [postV1PromSchList, year]); // ✅ year 의존성 추가

    const getDaysInMonth = (year: number, month: number) => {
        const start = dayjs(`${year}-${month + 1}-01`);
        const daysInMonth = start.daysInMonth();
        const startDay = start.day();

        const days = [];
        for (let i = 0; i < startDay; i++) {
            days.push(null);
        }
        for (let i = 1; i <= daysInMonth; i++) {
            days.push(i);
        }
        return { days, startDay };
    };
    const handlePrev = () => {
        setYear((prev) => prev - 1);
    };
    const handleNext = () => {
        setYear((prev) => prev + 1);
    };

    const handleGoToMonth = (num: number) => {
        setMonth(num);
        setMode('month');
    }

    return <>
        <div className="schedule_management_screen">
            <div className="schedule_management_screen_left">
                <div className="calender_box_header_middle">
                    <button onClick={handlePrev} className="calender_box_next_prev_btn">
                        <img
                            alt=""
                            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/prev_icon.png`}
                        />
                    </button>
                    <h2 className="calender_year_heading"> {t('yearScheduleDetail', {year : year })} </h2>
                    <button onClick={handleNext} className="calender_box_next_prev_btn">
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
                                        <h2> {t("promotionTestDate", {year: dateObj.format("YYYY"), month: dateObj.format("MM"), day: dateObj.format("DD")})} </h2>
                                        <div className="full_calendar_date_detail_text">
                                            <div className="calender_action_color_info">
                                                <div className="calender_action_color_dot bg_blue"></div>
                                                <h4> {t('auditSchedule')} </h4>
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
                        })}
                    </div>
                ) : (
                    <div className="schedule_management_screen_left_content">
                        <div className="no_schedule">
                            <div className="no_schedule_icon">
                                <img
                                    alt=""
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/no_schedule_icon.png`}
                                />
                            </div>
                            <h4> {t('notSchedule')} </h4>
                        </div>
                    </div>
                )}

                {/* <div className="selected date">
                    <h2 className="text-lg font-semibold mb-2">Selected Date</h2>
                    {selectedDate ? (
                        <p className="text-md">
                            {selectedDate.year}년 {selectedDate.month + 1}월 {selectedDate.date}일
                        </p>
                    ) : (
                        <p className="text-sm text-gray-500">Not Selected Date</p>
                    )}
                </div> */}
            </div>
            <div className="schedule_management_screen_right">
                <div className="calender_header">
                    <h2> {t('managePromotionSchedule')} </h2>
                    <div className="custom_popup_detail_text mb-0">
                        <p>
                            {t('managePromotionScheduleComment1')} <br />
                            {t('managePromotionScheduleComment2')}
                        </p>
                    </div>
                </div>
                <div className="schedule_management_calender_box">
                    <div className="calender_box_header">
                        <div className="calender_box_header_left">
                            <button className="all_btn" onClick={() => setMode('month')}> {t('month')} </button>
                            <button className="all_btn light_blue_btn ml8"> {t('year')} </button>
                        </div>
                        <div className="calender_box_header_middle">
                            <button
                                onClick={handlePrev}
                                className="calender_box_next_prev_btn"
                            >
                                <img
                                    alt=""
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/prev_icon.png`}
                                />
                            </button>
                            <h2 className="calender_year_heading">{year}{t('enDelYear')}</h2>
                            <button
                                onClick={handleNext}
                                className="calender_box_next_prev_btn"
                            >
                                <img
                                    alt=""
                                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/next_icon.png`}
                                />
                            </button>
                        </div>
                        <div className="calender_box_header_right">
                            <button className="all_btn blue_btn" style={{ visibility: 'hidden' }}> {t('saveButt2')} </button>
                        </div>
                    </div>
                    <div className="schedule_management_calender_main">
                        <div className="calender_action_colors">
                            <div className="calender_action_color_li">
                                <div className="calender_action_color_info">
                                    <div className="calender_action_color_dot"></div>
                                    <h4> {t('today')} </h4>
                                </div>
                            </div>
                            <div className="calender_action_color_li">
                                <div className="calender_action_color_info">
                                    <div className="calender_action_color_dot bg_blue"></div>
                                    <h4> {t('promotionDate')} </h4>
                                </div>
                            </div>
                            <div className="calender_action_color_li">
                                <div className="calender_action_color_info">
                                    <div className="calender_action_color_dot bg_gray3"></div>
                                    <h4> {t('selectDate3')} </h4>
                                </div>
                            </div>
                        </div>

                        <div className="calendar_boxes_main">
                            {months.map((month) => {
                                const { days } = getDaysInMonth(year, month);
                                const isCurrentMonth =
                                    month === today.month() && year === today.year();
                                return (
                                    <div
                                        key={month}
                                        className={`calendar_box ${isCurrentMonth ? 'current-month' : ''}`}
                                        onClick={() => handleGoToMonth(month)}
                                    >
                                        <h3 className="calendar_month_heading">{t(`months.${month + 1}`)}  </h3>
                                        <div className="calendar_weekdays">
                                            {weekdaysShort.map((day, idx) => (
                                                <div
                                                    key={day}
                                                    className={`calendar_day ${idx === 0 ? 'sunday' : ''}`}
                                                >
                                                    {day}
                                                </div>
                                            ))}
                                            {days.map((day, index) => {
                                                const columnIndex = index % 7;
                                                const isToday =
                                                    day === today.date() &&
                                                    month === today.month() &&
                                                    year === today.year();

                                                const isSelected =
                                                    selectedDate?.date === day &&
                                                    selectedDate?.month === month &&
                                                    selectedDate?.year === year;

                                                const isPromotion = promotionDates.some(
                                                    (pd) =>
                                                        pd.date === day &&
                                                        pd.month === month &&
                                                        pd.year === year,
                                                );

                                                return (
                                                    <div
                                                        key={index}
                                                        className={`calendar_date 
                                                            ${columnIndex === 0 ? 'sunday' : ''}
                                                            ${isSelected ? 'selected' : ''}
                                                            ${isPromotion ? 'promotion' : ''}
                                                            ${isToday ? 'today' : ''}`}
                                                        onClick={() => {
                                                            if (day)
                                                                setSelectedDate({ date: day, month, year });
                                                        }}
                                                    >
                                                        {day || ''}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
}

export default YearCalendar;