import { useState, useRef, useCallback } from 'react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';
import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import '../../src/fullcalendar.css';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';
function formatDateYMD(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
export const ScheduleManagePublish = () => {
  const INITIAL_EVENTS = [
    {
      id: 1,
      title: '4건',
      start: '2025-07-14',
      end: '2025-07-14',
      bg: 'blue',
    },
    {
      id: 2,
      title: '4건',
      start: '2025-07-14',
      end: '2025-07-14',
      bg: 'red',
    },
    {
      id: 3,
      title: '4건',
      start: '2025-07-14',
      end: '2025-07-14',
      bg: 'yellow',
    },
    {
      id: 3,
      title: '4건',
      start: '2025-07-14',
      end: '2025-07-14',
      bg: 'green',
    },
    {
      id: 3,
      title: '4건',
      start: '2025-07-14',
      end: '2025-07-14',
      bg: 'purple',
    },
    {
      id: 4,
      title: '4건',
      start: '2025-07-21',
      end: '2025-07-21',
      bg: 'blue',
    },
    {
      id: 5,
      title: '4건',
      start: '2025-07-21',
      end: '2025-07-21',
      bg: 'red',
    },
    {
      id: 5,
      title: '4건',
      start: '2025-07-21',
      end: '2025-07-21',
      bg: 'yellow',
    },
    {
      id: 6,
      title: '4건',
      start: '2025-07-22',
      end: '2025-07-22',
      bg: 'green',
    },
    {
      id: 6,
      title: '4건',
      start: '2025-07-22',
      end: '2025-07-22',
      bg: 'purple',
    },
    {
      id: 7,
      title: '4건',
      start: '2025-07-23',
      end: '2025-07-23',
      bg: 'yellow',
    },
    {
      id: 7,
      title: '4건',
      start: '2025-07-24',
      end: '2025-07-24',
      bg: 'yellow',
    },
    {
      id: 7,
      title: '4건',
      start: '2025-07-25',
      end: '2025-07-25',
      bg: 'yellow',
    },
    {
      id: 7,
      title: '4건',
      start: '2025-07-30',
      end: '2025-07-30',
      bg: 'yellow',
    },
    {
      id: 7,
      title: '4건',
      start: '2025-07-31',
      end: '2025-07-31',
      bg: 'yellow',
    },
    {
      id: 7,
      title: '4건',
      start: '2025-07-10',
      end: '2025-07-10',
      bg: 'yellow',
    },
    {
      id: 7,
      title: '4건',
      start: '2025-07-11',
      end: '2025-07-11',
      bg: 'yellow',
    },
  ];

  // Korean weekdays: Sunday to Saturday
  const koreanWeekdays = [
    '(일)',
    '(월)',
    '(화)',
    '(수)',
    '(목)',
    '(금)',
    '(토)',
  ];

  const renderDayCellContent = (arg) => {
    const date = arg.date;
    const day = date.getDay(); // 0 (Sun) to 6 (Sat)
    const dayNumber = date.getDate();
    const dayText = koreanWeekdays[day];

    return (
      <div>
        <div>
          {dayNumber} {dayText}
        </div>
      </div>
    );
  };

  const [selectedDates, setSelectedDates] = useState(new Set());
  const calendarRef = useRef(null);

  const handleDateClick = (info) => {
    const ds = formatDateYMD(info.date);
    setSelectedDates((prev) => {
      const next = new Set(prev);
      if (next.has(ds)) next.delete(ds);
      else next.add(ds);
      return next;
    });
  };

  // dayCellClassNames runs on re-render and can use current state
  const dayCellClassNames = useCallback(
    (arg) => {
      const ds = formatDateYMD(arg.date);
      return selectedDates.has(ds) ? ['active'] : [];
    },
    [selectedDates],
  );

  return (
    <>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          {/* <div className="menu_logo_container type2"></div> */}
          <MenuPublish2 />
        </div>
        <div className="content_container">
          <HeaderPublish
            location={true}
            breadcrumb={true}
            b_title={'고객관리'}
            b_text1={'고객관리'}
            b_text2={'체험 착용 관리'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">일정관리</h3>

              <div className="row">
                <div className="col-12 col-md-6">
                  <div className="card mycard mb-20px">
                    <div className="card-body card_emp_list">
                      <ul className="emp_list_selection">
                        <li>
                          <button className="btn btn-light color-3 w-80px btn_sm">
                            직원 선택
                          </button>
                        </li>
                        <li className="emp_select">
                          <div>직원명</div>
                          <span></span>
                          <div>이영희</div>
                          <button className="btn btn-default p-0">
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/btn_del_phone.png'
                              }
                              alt=""
                            />
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="card mycard">
                    <div className="card-body">
                      <FullCalendar
                        monthMaxEventRows={4}
                        locale={'kr'}
                        initialEvents={INITIAL_EVENTS}
                        plugins={[dayGridPlugin, interactionPlugin]}
                        initialView="dayGridMonth"
                        // events={events}
                        weekends={true}
                        headerToolbar={{
                          start: 'dayGridMonth,dayGridWeek',
                          center: 'title today',
                          end: 'prev,next',
                        }}
                        buttonText={{
                          today: '오늘',
                          month: '월',
                          week: '주',
                          day: '일',
                        }}
                        views={{
                          dayGridMonth: {
                            dayHeaderFormat: { weekday: 'short' },
                            titleFormat: { year: 'numeric', month: 'long' }, // 월 뷰의 제목 형식
                          },
                          timeGridWeek: {
                            dayHeaderFormat: { weekday: 'short' },
                            titleFormat: {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            }, // 주 뷰의 제목 형식
                          },
                          timeGridDay: {
                            dayHeaderFormat: { weekday: 'short' },
                            titleFormat: {
                              weekday: 'long',
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                            }, // 일 뷰의 제목 형식
                          },
                        }}
                        eventHint={'long'}
                        height={'876px'}
                        moreLinkText={''}
                        eventTextColor={'black'}
                        dayMaxEventRows={false}
                        displayEventTime={false}
                        // selectable={!readOnly}
                        // editable={!readOnly}
                        dragScroll={true}
                        unselectAuto={true}
                        eventClassNames={(arg) => {
                          const ext_props = arg.event.extendedProps;
                          return ['calendar_count ' + ext_props.bg];
                        }}
                        eventClick={(e) => eventClickHandler(e)}
                        select={(e) => selectHandler(e)}
                        dayCellContent={renderDayCellContent}
                        eventContent={(arg) => {
                          const viewType = arg.view.type;
                          const event = arg.event;
                          if (
                            viewType === 'dayGridMonth' ||
                            viewType === 'dayGridWeek' ||
                            viewType === 'timeGridDay'
                          ) {
                            return {
                              html: `<div class="calendar_count_detail">
                                                  <div class="calendar_title">${event.title}</div>
                                              </div>`,
                            };
                          } else {
                            return {
                              html: event.title,
                            };
                          }
                        }}
                        dateClick={handleDateClick}
                        dayCellClassNames={dayCellClassNames}
                      />
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-6">
                  <div className="bluebar_top justify-content-between">
                    <div className="p-0">2025년 01월 02일</div>
                    <div className="d-flex gap-6px">
                      <button className="btn btn-default p-0 m-0">
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL + '/assets/icons/b_btn1.png'
                          }
                          alt=""
                        />
                      </button>
                      <button className="btn btn-default p-0 m-0">
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL + '/assets/icons/b_btn2.png'
                          }
                          alt=""
                        />
                      </button>
                      <button className="btn btn-default p-0 m-0">
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL + '/assets/icons/b_btn3.png'
                          }
                          alt=""
                        />
                      </button>
                      <button className="btn btn-default p-0 m-0">
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL + '/assets/icons/b_btn4.png'
                          }
                          alt=""
                        />
                      </button>
                      <button className="btn btn-default p-0 m-0">
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL + '/assets/icons/b_btn5.png'
                          }
                          alt=""
                        />
                      </button>
                      <button className="btn btn-default p-0 m-0">
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL + '/assets/icons/b_btn6.png'
                          }
                          alt=""
                        />
                      </button>
                    </div>
                  </div>
                  <div className="card mycard blue mt-20px">
                    <div className="card-body">
                      <button className="btn btn-rounded btn-dark w-190px btn_xs btn_floating_top lg f-12">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_user_gr.png'
                          }
                          alt=""
                        />
                        전태연<span>1950년 08월 10일</span>
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_arrow_gr.png'
                          }
                          alt=""
                        />
                      </button>
                      <div className="card mycard">
                        <div className="card-body">
                          <div className="resv_header">
                            <div className="resv_info">
                              <img
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/icon_blue_chat.png'
                                }
                                alt=""
                              />
                              <div>
                                <div className="line1">
                                  하나히어링 강남점<span>방문상담</span>
                                </div>
                                <div className="line2">
                                  L: Beltone IMP962-DRWC RIE
                                  (14ch:116/58(MP)-충전형)
                                </div>
                              </div>
                            </div>
                            <div className="resv_date">2025.02.26 09:00 AM</div>
                          </div>
                          <div className="resv_content">
                            <div className="resv_heading">
                              방문 상담 제목 들어갈 칸입니다.
                            </div>
                            방문 상담 제목 들어갈 칸입니다.
                            <br />
                            방문 상담 제목 들어갈 칸입니다.
                            <br />
                            방문 상담 제목 들어갈 칸입니다.
                          </div>
                          <div className="resv_footer">
                            <div className="info">
                              강동훈(하나히어링 강남점)
                              <span>2025.02.26 09:22 PM</span>
                            </div>
                            <div className="flex-center-end">
                              {/* <button className="btn btn-danger w-54p btn_xs">삭제</button> */}
                              <button className="btn btn-light color-2 w-75p btn_xs ms-5px">
                                수정
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card mycard yellow mt-20px">
                    <div className="card-body">
                      <button className="btn btn-rounded btn-dark w-190px btn_xs btn_floating_top lg f-12">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_user_gr.png'
                          }
                          alt=""
                        />
                        전태연<span>1950년 08월 10일</span>
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_arrow_gr.png'
                          }
                          alt=""
                        />
                      </button>
                      <div className="card mycard">
                        <div className="card-body">
                          <div className="resv_header">
                            <div className="resv_info">
                              <img
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/icon_orange_cal.png'
                                }
                                alt=""
                              />
                              <div>
                                <div className="line1">
                                  하나히어링 강남점(착용예약)<span>예약</span>
                                </div>
                                <div className="line2">
                                  L: Beltone IMP962-DRWC RIE
                                  (14ch:116/58(MP)-충전형)
                                </div>
                              </div>
                            </div>
                            <div className="resv_date">2025.02.26 09:00 AM</div>
                          </div>
                          <div className="resv_content">
                            다음날 2차 점검 fuc - 문자 발송
                          </div>
                          <div className="resv_footer">
                            <div className="info">
                              강동훈(하나히어링 강남점)
                              <span>2025.02.26 09:22 PM</span>
                            </div>
                            <div className="flex-center-end">
                              <button className="btn btn-primary w-75p btn_xs">
                                방문확인
                              </button>
                              <button className="btn btn-dark w-75p btn_xs ms-5px">
                                방문확인
                              </button>
                              <button className="btn btn-light color-4 w-75p btn_xs ms-5px">
                                예약취소
                              </button>
                              <button className="btn btn-light color-2 w-75p btn_xs ms-5px">
                                수정
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex gap-20px mt-20px position-relative">
                    <div className="card foncard blue">
                      <button className="btn btn-rounded btn-dark w-190px btn_xs btn_floating_top f-12">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_user_gr.png'
                          }
                          alt=""
                        />
                        시그니아 본사
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_arrow_gr.png'
                          }
                          alt=""
                        />
                      </button>
                      <div className="foncard_top">
                        <div className="foninfo">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/icon_call1.png'
                            }
                            alt=""
                          />
                          <div>
                            010-8480-7821<span>전화 오는 중</span>
                          </div>
                        </div>
                      </div>
                      <div className="foncard_desc">
                        참고 사항 입력
                        <br />
                        참고 사항 입력
                      </div>
                      <div className="foncard_footer">
                        2025.02.26 09:00 AM<span>02-3288-9304</span>
                      </div>
                    </div>
                    <div className="card foncard red">
                      <button className="btn btn-rounded btn-dark w-190px btn_xs btn_floating_top f-12">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_user_gr.png'
                          }
                          alt=""
                        />
                        전태연<span>1950년 08월 10일</span>
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_arrow_gr.png'
                          }
                          alt=""
                        />
                      </button>
                      <div className="foncard_top">
                        <div className="foninfo">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              '/assets/icons/icon_call2.png'
                            }
                            alt=""
                          />
                          <div>
                            010-8480-7821<span>부재중</span>
                          </div>
                        </div>
                      </div>
                      <div className="foncard_desc">
                        참고 사항 입력
                        <br />
                        참고 사항 입력
                      </div>
                      <div className="foncard_footer">
                        2025.02.26 09:00 AM<span>02-3288-9304</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
