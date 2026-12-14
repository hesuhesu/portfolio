import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import '../../src/fullcalendar.css';
import { useState, useEffect } from 'react';
export const DashboardPublish2 = () => {
  let todayStr = new Date().toISOString().replace(/T.*$/, ''); // YYYY-MM-DD of today

  const INITIAL_EVENTS = [
    {
      id: 1,
      title: '8:00 AM',
      desc: '수리예약<br />줄 끊어짐',
      type: '[일반]',
      start: '2025-07-14 08:00',
      end: '2025-07-14 09:00',
      bg: 'red',
      user: '김상철님',
    },
    {
      id: 2,
      title: '8:30 AM',
      desc: '수리예약<br />줄 끊어짐',
      type: '[일반]',
      start: '2025-07-14 08:30',
      end: '2025-07-14 09:15',
      bg: 'blue',
      user: '김상철님',
    },
    {
      id: 3,
      title: '2:00 PM',
      desc: '수리예약<br />줄 끊어짐',
      type: '[일반]',
      start: '2025-07-14 14:00',
      end: '2025-07-14 15:00',
      bg: 'orange',
      user: '김상철님',
    },
    {
      id: 4,
      title: '2:00 PM',
      desc: '수리예약<br />줄 끊어짐',
      type: '[일반]',
      start: '2025-07-14 14:00',
      end: '2025-07-14 15:00',
      bg: 'orange',
      user: '김상철님',
    },
    {
      id: 6,
      title: '9:00 AM',
      desc: '수리예약<br />줄 끊어짐',
      type: '[일반]',
      start: '2025-07-15 09:00',
      end: '2025-07-15 10:00',
      bg: 'orange',
      user: '김상철님',
    },
    {
      id: 7,
      title: '9:30 AM',
      desc: '수리예약<br />줄 끊어짐',
      type: '[일반]',
      start: '2025-07-15 09:30',
      end: '2025-07-15 10:15',
      bg: 'orange',
      user: '김상철님',
    },
    {
      id: 8,
      title: '1:00 PM',
      desc: '정기 청력검사 예정일',
      type: '[일반]',
      start: '2025-07-16 13:00',
      end: '2025-07-16 14:00',
      bg: 'grey',
      user: '김상철님',
    },
    {
      id: 9,
      title: '2:00 AM',
      desc: '신규상담<br />왼쪽이 더 불편/ 보청기 사용 경험이 없으심',
      type: '[일반]',
      start: '2025-07-16 14:00',
      end: '2025-07-16 15:00',
      bg: 'orange',
      user: '김상철님',
    },
    {
      id: 10,
      title: '2:00 AM',
      desc: '정기 청력검사 예정일',
      type: '[일반]',
      start: '2025-07-16 14:00',
      end: '2025-07-16 15:00',
      bg: 'orange',
      user: '김상철님',
    },
    {
      id: 11,
      title: '2:00 AM',
      desc: '정기 청력검사 예정일',
      type: '[일반]',
      start: '2025-07-16 14:00',
      end: '2025-07-16 15:00',
      bg: 'orange',
      user: '김상철님',
    },
    {
      id: 11,
      title: '8:30 AM',
      desc: '정기 청력검사 예정일',
      type: '[일반]',
      start: '2025-07-17 08:30',
      end: '2025-07-17 09:15',
      bg: 'orange',
      user: '김상철님',
    },
  ];
  console.log(INITIAL_EVENTS);
  useEffect(() => {
    // DOM manipulation to inject input into custom button
    const buttonEl = document.querySelector('.fc-toolbar-chunk');
    // if (buttonEl && !buttonEl.querySelector('input')) {
    // 1. Create the select element
    const select = document.createElement('select');
    select.className = 'form-select w-200px';
    select.onchange = (e) => alert('Hello');
    // 2. Create and append option elements
    const options = ['하나히어링 강남점'];
    options.forEach((text, index) => {
      const option = document.createElement('option');
      option.value = `value${index + 1}`;
      option.textContent = text;
      select.appendChild(option);
    });
    // 3. Append the select to the body (or another container)
    buttonEl.prepend(select);
    // }
  }, []);

  const renderEventContent = (eventInfo) => {
    console.log(eventInfo.event);
    return (
      <div className="calendar_detail">
        <div>
          {eventInfo.event.title}
          <span>{eventInfo.event.extendedProps.type}</span>
        </div>
        <div>{eventInfo.event.extendedProps.user}</div>
      </div>
    );
  };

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
            b_title={'대시보드'}
            b_text1={'대시보드'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">대시보드</h3>

              <div className="card mycard">
                <div className="card-body">
                  <FullCalendar
                    slotMinTime="08:00:00" // Start showing calendar from 8 AM
                    slotMaxTime="22:00:00" // End showing at 8 PM// plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                    plugins={[
                      dayGridPlugin,
                      timeGridPlugin,
                      interactionPlugin,
                      // scrollgridPlugin
                    ]}
                    initialView="dayGridMonth"
                    // events={events}
                    initialEvents={INITIAL_EVENTS} // alternatively, use the `events` setting to fetch from
                    eventContent={(arg) => {
                      const viewType = arg.view.type;
                      const event = arg.event;
                      if (viewType === 'dayGridMonth') {
                        // For Month View
                        return {
                          html: `<div class="calendar_detail lg">
                                                    <div class="calendar_title">${event.title}<span>${event.extendedProps.type}</span></div>
                                                    <div class="calendar_caption"><img class="me-4px" src="${process.env.PUBLIC_URL}/assets/icons/cal_user_icon.png" alt="" />${event.extendedProps.user}</div>
                                                    <div class="calendar_desc">${event.extendedProps.desc}</div>
                                                </div>`,
                        };
                      } else if (
                        viewType === 'timeGridWeek' ||
                        viewType === 'timeGridDay'
                      ) {
                        // For Week/Day View
                        return {
                          // html: `<div><b>${event.title}</b><br>${event.extendedProps.description || ''}</div>`,
                          html: `<div class="calendar_detail sm">
                                                            <div class="calendar_title">${event.title}<span>${event.extendedProps.type}</span></div>
                                                            <div class="calendar_caption"><img class="me-4px" src="${process.env.PUBLIC_URL}/assets/icons/cal_user_icon.png" alt="" />${event.extendedProps.user}</div>
                                                        </div>`,
                        };
                      } else {
                        // Default fallback
                        return {
                          html: event.title,
                        };
                      }
                    }} // custom render function
                    locale={'kr'}
                    weekends={true}
                    headerToolbar={{
                      start: 'dayGridMonth,timeGridWeek',
                      center: 'title today',
                      end: 'prev,next',
                    }}
                    buttonText={{
                      today: '오늘',
                      month: '월',
                      week: '주',
                      day: '일',
                    }}
                    eventClassNames={(arg) => {
                      const ext_props = arg.event.extendedProps;
                      if (arg.view.type == 'dayGridMonth') {
                        return ['calendar_event lg ' + ext_props.bg];
                      } else {
                        return ['calendar_event ' + ext_props.bg];
                      }
                    }}
                    allDaySlot={false}
                    slotLabelFormat={{
                      hour: '2-digit',
                      minute: '2-digit',
                      meridiem: 'short', // e.g., AM/PM
                      hour12: true, // or false for 24-hour format
                    }}
                    eventHint={'long'}
                    height={'876px'}
                    // moreLinkText={""}
                    // eventTextColor={"black"}
                    dayMaxEventRows={4}
                    displayEventTime={false}
                    // selectable={!readOnly}
                    // editable={!readOnly}
                    // dragScroll={true}
                    // unselectAuto={true}
                    // dayCellContent={dayCellContentRender}
                    // dayCellDidMount={arg => {
                    //     if (arg.el) {
                    //     const numberEl = arg.el.querySelector(".fc-daygrid-day-top");
                    //     if (numberEl) {
                    //         (numberEl as HTMLElement).style.flexDirection = "column";
                    //     }
                    //     }
                    // }}
                    // eventContent={eventContentRender}
                    // eventClick={e => eventClickHandler(e)}
                    // select={e => selectHandler(e)}
                    // moreLinkDidMount={e => moreLinkDidMountHandler(e)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
