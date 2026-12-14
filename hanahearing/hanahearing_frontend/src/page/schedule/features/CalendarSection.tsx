import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ScheduleApiForm } from '../interface';
import dayjs from 'dayjs';
import { formattedYMD } from '../../../common/utils/formatDay';

const CalendarSection = ({
  searchParams,
  setSearchParams,
  postScheduleCalendar,
}: {
  searchParams: ScheduleApiForm;
  setSearchParams: React.Dispatch<React.SetStateAction<ScheduleApiForm>>;
  postScheduleCalendar: any;
}) => {
  const koreanWeekdays = [
    '(일)',
    '(월)',
    '(화)',
    '(수)',
    '(목)',
    '(금)',
    '(토)',
  ];

  const [selectedDate, setSelectedDate] = useState<string>(
    searchParams.date || dayjs().format('YYYY-MM-DD'),
  );

  // 일정 이벤트 변환 함수
  const convertEventList = (list: any[] = []) => {
    const events: any[] = [];

    list.forEach((item, index) => {
      const {
        date,
        consultationCount,
        callCount,
        reserveCount,
        saleCount,
        repairCount,
      } = item;

      if (consultationCount)
        events.push({
          id: `${index}-consultation`,
          title: `${consultationCount}건`,
          start: date,
          end: date,
          bg: 'blue',
        });

      if (callCount)
        events.push({
          id: `${index}-call`,
          title: `${callCount}건`,
          start: date,
          end: date,
          bg: 'red',
        });

      if (reserveCount)
        events.push({
          id: `${index}-reserve`,
          title: `${reserveCount}건`,
          start: date,
          end: date,
          bg: 'yellow',
        });

      if (saleCount)
        events.push({
          id: `${index}-sale`,
          title: `${saleCount}건`,
          start: date,
          end: date,
          bg: 'green',
        });

      if (repairCount)
        events.push({
          id: `${index}-repair`,
          title: `${repairCount}건`,
          start: date,
          end: date,
          bg: 'purple',
        });
    });
    return events;
  };

  // FullCalendar 인스턴스 접근용 (초기 렌더 시 visible range를 강제 동기화하기 위함)
  const ref = useRef<any>(null);

  const renderDayCellContent = (arg: any) => {
    const date = arg.date;
    const day = date.getDay();
    const dayNumber = date.getDate();
    const dayText = koreanWeekdays[day];
    return (
      <div>
        {dayNumber} {dayText}
      </div>
    );
  };

  const onDateSet = (arg: any) => {
    const startDate = dayjs(arg.start).format('YYYY-MM-DD');
    const endDate = dayjs(arg.end).format('YYYY-MM-DD');

    // 뷰 기준 날짜 → 달력 재렌더 시 initialDate 등에 사용
    const currentStart = dayjs(arg.view.currentStart).format('YYYY-MM-DD');

    const newMode = arg.view.type === 'dayGridMonth' ? 1 : 2;

    setSearchParams((prev: any) => ({
      ...prev,
      startDate,
      endDate,
      viewDate: currentStart, // 새로고침 시 initialDate 용
      mode: newMode, // 새로고침 시 initialView 용
    }));
  };

  useEffect(() => {
    // FullCalendar의 datesSet이 초기 렌더에서 늦게 호출되거나 URL에 stale range가 있는 경우를 대비
    // => 현재 visible range(start/end)를 한 번이라도 동기화해 API가 항상 달력에 맞춰 조회되도록 함
    const api = ref.current?.getApi?.();
    if (!api) return;

    const startDate = dayjs(api.view.activeStart).format('YYYY-MM-DD');
    const endDate = dayjs(api.view.activeEnd).format('YYYY-MM-DD');
    const currentStart = dayjs(api.view.currentStart).format('YYYY-MM-DD');
    const newMode = api.view.type === 'dayGridMonth' ? 1 : 2;

    if (
      searchParams.startDate === startDate &&
      searchParams.endDate === endDate &&
      searchParams.viewDate === currentStart &&
      searchParams.mode === newMode
    ) {
      return;
    }

    setSearchParams((prev: any) => ({
      ...prev,
      startDate,
      endDate,
      viewDate: currentStart, // 새로고침/재렌더 시 initialDate 용
      mode: newMode, // 새로고침/재렌더 시 initialView 용
    }));
  }, [
    setSearchParams,
    searchParams.mode,
    searchParams.viewDate,
    searchParams.startDate,
    searchParams.endDate,
  ]);

  const handleDateClick = (info: any) => {
    const ds = formattedYMD(info.date);
    setSelectedDate(ds);
    setSearchParams((prev) => ({
      ...prev,
      date: ds,
    }));
  };

  const dayCellClassNames = useCallback(
    (arg: any) => {
      const ds = formattedYMD(arg.date);
      return selectedDate === ds ? ['active'] : [];
    },
    [selectedDate],
  );
  const tabMapping: Record<string, string> = {
    consultation: '2',
    sale: '8',
    repair: '4',
    reserve: '1',
    call: '6',
  };

  return (
    <div className="card mycard">
      <div className="card-body">
        <FullCalendar
          ref={ref}
          locale={'kr'}
          events={convertEventList(postScheduleCalendar?.eventList || [])}
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView={searchParams.mode === 1 ? 'dayGridMonth' : 'dayGridWeek'}
          initialDate={searchParams.viewDate || undefined} // 뷰 기준 날짜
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
              titleFormat: { year: 'numeric', month: 'long' },
            },
            timeGridWeek: {
              dayHeaderFormat: { weekday: 'short' },
              titleFormat: {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              },
            },
            timeGridDay: {
              dayHeaderFormat: { weekday: 'short' },
              titleFormat: {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              },
            },
          }}
          height={'876px'}
          moreLinkText={''}
          eventTextColor={'black'}
          dayMaxEventRows={false}
          displayEventTime={false}
          dragScroll={true}
          unselectAuto={true}
          eventClassNames={(arg) => [
            'calendar_count ' + arg.event.extendedProps.bg,
          ]}
          viewDidMount={(arg) => {
            if (arg.view.type === 'dayGridMonth') {
              setSearchParams((prev) => ({ ...prev, mode: 1 }));
            } else if (arg.view.type === 'dayGridWeek') {
              setSearchParams((prev) => ({ ...prev, mode: 2 }));
            }
          }}
          dayCellContent={renderDayCellContent}
          dayCellClassNames={dayCellClassNames}
          datesSet={onDateSet}
          dateClick={handleDateClick}
          eventContent={(arg) => {
            const viewType = arg.view.type;
            const event = arg.event;
            if (
              ['dayGridMonth', 'dayGridWeek', 'timeGridDay'].includes(viewType)
            ) {
              return {
                html: `<div class="calendar_count_detail"><div class="calendar_title">${event.title}</div></div>`,
              };
            } else {
              return { html: event.title };
            }
          }}
          eventClick={(clickInfo) => {
            const clickedDate = dayjs(clickInfo.event.start).format(
              'YYYY-MM-DD',
            );
            const eventType = clickInfo.event.id.split('-')[1];
            const tab = tabMapping[eventType] || '7';

            setSearchParams((prev) => ({
              ...prev,
              date: clickedDate,
              tab,
            }));
          }}
        />
      </div>
    </div>
  );
};

export default CalendarSection;
