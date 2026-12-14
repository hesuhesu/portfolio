import { MobileHeaderPublish } from './MobileHeaderPublish';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';
import { useEffect } from 'react';

export const DashboardPublishMobile = () => {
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

  return (
    <>
      <div className="mobile-wrapper2">
        <div className="">
          <MobileHeaderPublish />
        </div>
        <div className="content_container">
          <div className="content_wrapper">
            <div className="content_body px-0">
              <h3 className="page_title mb-20px px-15px">대시보드</h3>
              <div className="my_fc_mobile">
                <FullCalendar
                  plugins={[dayGridPlugin, interactionPlugin]}
                  initialView="dayGridMonth"
                  // events={events}
                  locale={'kr'}
                  weekends={true}
                  headerToolbar={{
                    start: 'dayGridMonth,dayGridWeek',
                    end: 'title,today prev,next',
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
                  height={'703px'}
                  moreLinkText={''}
                  eventTextColor={'black'}
                  dayMaxEventRows={3}
                  displayEventTime={false}
                  // selectable={!readOnly}
                  // editable={!readOnly}
                  dragScroll={true}
                  unselectAuto={true}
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
                  eventClick={(e) => eventClickHandler(e)}
                  select={(e) => selectHandler(e)}
                  moreLinkDidMount={(e) => moreLinkDidMountHandler(e)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
