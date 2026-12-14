import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { ExperienceRequestType } from '../interface';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';

export const CalendarSection = ({
  searchParams,
  getExperience,
  setSearchParams,
}: {
  searchParams: any;
  getExperience: any;
  setSearchParams: React.Dispatch<React.SetStateAction<ExperienceRequestType>>;
}) => {
  // 일정 이벤트 변환 함수
  const convertEventList = (list: any[] = []) => {
    const events: any[] = [];

    list.forEach((item, index) => {
      const {
        experienceId,
        experienceStartAt,
        experienceEndAt,
        customerName,
        customerAlias,
        experienceType,
        productDetailData,
        side,
      } = item;
      const displayName = customerAlias || customerName;
      // title 텍스트 생성 함수
      const makeTitle = () => {
        if (!productDetailData) return displayName; // fallback

        const itemDataList = item.itemDataList || [];
        const hearingAidCount = Array.isArray(itemDataList)
          ? itemDataList.length
          : 0;

        let text = `${displayName} ` || '';

        // 방향 텍스트
        side && (text += side);

        // 보청기명 텍스트
        productDetailData.productName &&
          (text += `: ${productDetailData.productName}`);

        // 출력명 텍스트
        productDetailData?.hearingAidOutputName &&
          productDetailData?.hearingAidOutputName.length !== 0 &&
          (text += `(${productDetailData.hearingAidOutputName})`);

        // 배터리 텍스트
        productDetailData?.battery &&
          (text += `-${productDetailData.batteryName}`);

        // 보청기가 여러 개인 경우: 끝에 "외 N-1개" 붙임
        if (hearingAidCount > 1) {
          text += ` 외 ${hearingAidCount - 1}개`;
        }

        return text || '';
      };
      if (experienceType === 'ONSITE')
        events.push({
          id: `${index}-ONSITE`,
          title: makeTitle(),
          start: dayjs(experienceStartAt).format('YYYY-MM-DD'),
          end: dayjs(experienceEndAt).add(1, 'day').format('YYYY-MM-DD'),
          user: displayName,
          experienceId: experienceId,
          extendedProps: {
            customerName,
            customerAlias,
            productDetailData,
            side,
            experienceId,
            bg: 'orange',
          },
        });
      if (experienceType === 'RENT')
        events.push({
          id: `${index}-RENT`,
          title: makeTitle(),
          start: dayjs(experienceStartAt).format('YYYY-MM-DD'),
          end: dayjs(experienceEndAt).add(1, 'day').format('YYYY-MM-DD'),
          user: displayName,
          experienceId: experienceId,
          extendedProps: {
            customerName,
            customerAlias,
            productDetailData,
            side,
            experienceId,
            bg: 'blue',
          },
        });
      if (experienceType === 'EXP')
        events.push({
          id: `${index}-EXP`,
          title: makeTitle(),
          start: dayjs(experienceStartAt).format('YYYY-MM-DD'),
          end: dayjs(experienceEndAt).add(1, 'day').format('YYYY-MM-DD'),
          user: displayName,
          experienceId: experienceId,
          extendedProps: {
            customerName,
            customerAlias,
            productDetailData,
            side,
            experienceId,
            bg: 'green',
          },
        });
    });
    return events;
  };

  const [events, setEvents] = useState(convertEventList(getExperience || []));

  useEffect(() => {
    setEvents(convertEventList(getExperience || []));
  }, [getExperience]);
  return (
    <div className="col-12 col-md-6">
      <div className="card mycard">
        <div className="card-body calendar_event_experience">
          <FullCalendar
            // monthMaxEventRows={4}
            locale={'kr'}
            plugins={[dayGridPlugin, interactionPlugin]}
            initialView="dayGridMonth"
            events={events}
            eventClassNames={(arg) => {
              const ext_props = arg.event.extendedProps;
              if (arg.view.type == 'dayGridMonth') {
                return ['calendar_event sm ' + ext_props.bg];
              } else {
                return ['calendar_event sm ' + ext_props.bg];
              }
            }}
            eventContent={(arg) => {
              const event = arg.event;
              return {
                html: `
      <div class="calendar_detail" 
           style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
        <div class="calendar_title" 
             style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
          <span style="margin: 1px" >
            <img
                 src="${process.env.PUBLIC_URL}/assets/icons/cal_user_icon.png" 
                 alt="" />
          </span>
          ${event.title}
        </div>
      </div>`,
              };
            }}
            eventClick={(clickInfo) => {
              const { extendedProps } = clickInfo.event;

              // event에 넣어둔 값 (예: user, bg 등)을 꺼낼 수 있음
              const experienceIdFromProps = Number(
                extendedProps?.experienceId ?? 0,
              );
              const indexFromEventId = Number(
                String(clickInfo.event.id).split('-')[0] ?? -1,
              );
              const sourceItem =
                indexFromEventId >= 0 && Array.isArray(getExperience)
                  ? getExperience[indexFromEventId]
                  : null;
              const experienceIdFromSource = Number(
                sourceItem?.experienceId ??
                  sourceItem?.id ??
                  sourceItem?.basicData?.experienceId ??
                  0,
              );
              const experienceId =
                experienceIdFromProps || experienceIdFromSource;
              if (!experienceId) return;

              setSearchParams((prev) => ({
                ...prev,
                id: experienceId,
              }));

              setEvents((prev) =>
                prev.map((ev) => {
                  if (ev.id === clickInfo.event.id) {
                    return {
                      ...ev,
                      extendedProps: { ...ev.extendedProps, bg: 'orange2' },
                    };
                  } else {
                    const originalBg = ev.id.includes('-RENT')
                      ? 'blue'
                      : ev.id.includes('-EXP')
                        ? 'green'
                        : '';
                    return {
                      ...ev,
                      extendedProps: { ...ev.extendedProps, bg: originalBg },
                    };
                  }
                }),
              );
            }}
            weekends={true}
            headerToolbar={{
              start: 'dayGridMonth,dayGridWeek',
              center: 'title today',
              end: 'prev,next',
            }}
            buttonText={{ today: '오늘', month: '월', week: '주', day: '일' }}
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
            datesSet={(arg) => {
              const convertedDate = (() => {
                const match = arg.view.title.match(/(\d+)년 (\d+)월/);
                if (!match) return '';
                const year = match[1];
                const month = match[2].padStart(2, '0');
                return `${year}-${month}`;
              })();
              setSearchParams((prev) => ({
                ...prev,
                month: convertedDate,
              }));
            }}
          />
        </div>
      </div>
    </div>
  );
};
