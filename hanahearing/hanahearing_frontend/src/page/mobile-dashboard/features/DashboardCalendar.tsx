import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import dayjs from 'dayjs';
import { useCallback, useRef, useState } from 'react';
import { purposeBracketLabel } from '../../../common/constants/reservePurpose';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';
import { useModal } from '../../../common/hooks/useModal';
import { PostMainpageCalendarApiForm } from '../interface';
import styles from '../../../mobile_fullcalendar.module.css';

const DashboardCalendar = ({
  searchParams,
  setSearchParams,
  postMainpageCalendar,
  selectfranchiseId,
  selectfranchiseName,
}: {
  searchParams: PostMainpageCalendarApiForm;
  setSearchParams: React.Dispatch<
    React.SetStateAction<PostMainpageCalendarApiForm>
  >;
  postMainpageCalendar: any;
  selectfranchiseId: number | null;
  selectfranchiseName: string;
}) => {
  const ref = useRef<FullCalendar>(null);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  // useEffect(() => {
  //   const reserveList = postMainpageCalendar?.reserveList || [];
  //   setEvents(convertEventList(postMainpageCalendar?.reserveList));
  // }, [postMainpageCalendar]);

  // const adjustTimeSlotHeight = () => {
  //   const cols = document.querySelectorAll('.fc-timegrid-col');

  //   cols.forEach((col) => {
  //     const slots = col.querySelectorAll(
  //       '.fc-timegrid-slot-lane',
  //     ) as NodeListOf<HTMLElement>;

  //     slots.forEach((slot) => {
  //       const events = slot.querySelectorAll(
  //         '.fc-timegrid-event',
  //       ) as NodeListOf<HTMLElement>;

  //       if (events.length === 0) return;

  //       const baseSlotHeight = 44;
  //       let totalEventHeight = 0;

  //       events.forEach((event) => {
  //         totalEventHeight += event.offsetHeight + 4; // 여백 포함
  //       });

  //       const finalHeight = Math.max(baseSlotHeight, totalEventHeight + 8);

  //       slot.style.height = `${finalHeight}px`;
  //     });
  //   });
  // };

  // 데이터 -> 이벤트 변환 함수
  const convertEventList = (reserveList: any[] = []) => {
    const events: any[] = [];

    reserveList.forEach((item, idx) => {
      const { reserveDataList } = item;
      if (Array.isArray(reserveDataList)) {
        reserveDataList.forEach((reserve, i) => {
          events.push({
            id: `${idx}-${i}-${reserve.reserveId}`,
            title: dayjs(reserve.reserveAt).format('h:mm A'),
            desc: reserve.content || '',
            type: purposeBracketLabel(reserve.purposeName || ''),
            start: reserve.reserveAt,
            end: reserve.reserveEndAt,
            bg:
              reserve.statusName === '예약취소'
                ? 'grey'
                : reserve.statusName === '예약'
                  ? 'orange'
                  : reserve.statusName === '방문확인'
                    ? 'blue'
                    : reserve.statusName === '방문안함'
                      ? 'red'
                      : 'grey',
            user: reserve.managerName || '',
            extendedProps: reserve,
          });
        });
      }
    });
    return events;
  };

  // 현재 달 범위 변경
  const onDateSet = (arg: any) => {
    const startDate = dayjs(arg.start).format('YYYY-MM-DD');
    const endDate = dayjs(arg.end).format('YYYY-MM-DD');

    setSearchParams((prev: PostMainpageCalendarApiForm) => ({
      ...prev,
      startDate: startDate,
      endDate: endDate,
      viewDate: startDate, // 새로고침 시 initialDate 용
    }));
  };

  const handleDateClick = (arg: any) => {
    // const zeroTimeStr = `${arg.dateStr}`;
    // handleModal({
    //   isOpen: true,
    //   noHeader: true,
    //   className: 'my_modal',
    //   modalSize: 'md',
    //   contents: (
    //     <DashboardReserve
    //       searchParams={searchParams}
    //       setSearchParams={setSearchParams}
    //       franchiseId={selectfranchiseId}
    //       selectfranchiseName={selectfranchiseName}
    //       initialReserveAt={zeroTimeStr}
    //     />
    //   ),
    //   type: '',
    //   depth: 1,
    // });
  };

  const handleEventClick = (clickInfo: any) => {
    const card = clickInfo.event.extendedProps;
    if (card?.customerId) {
      goToNavigation(
        `mobile/customer/management/${card.customerId}?rs=${card.reserveId ?? ''}`,
        {},
        false,
      );
    }
  };

  //
  const [tooltip, setTooltip] = useState<{
    visible: boolean;
    x: number;
    y: number;
    content: React.ReactNode;
  }>({
    visible: false,
    x: 0,
    y: 0,
    content: null,
  });

  const handleMouseEnter = (e: React.MouseEvent, props: any) => {
    setTooltip({
      visible: true,
      x: e.clientX + 10, // 화면 기준 마우스 X
      y: e.clientY + 10, // 화면 기준 마우스 Y
      content: (
        <div
          style={{
            fontSize: '13px',
            lineHeight: '1.4',
            minWidth: '300px',
            maxWidth: '400px',
            background: '#fff',
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '10px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            color: '#333',
            fontFamily: 'pretandard',
            zIndex: 9000,
          }}
        >
          <div style={{ fontWeight: 600, marginBottom: '4px' }}>
            고객명: {props.customerAlias || props.customerName || '고객 없음'}
          </div>
          {/* <div style={{ marginBottom: '2px' }}>
            상태:{' '}
            <span style={{ fontWeight: 500 }}>{props.statusName || '-'}</span>
          </div>
          <div style={{ marginBottom: '2px' }}>
            담당자:{' '}
            <span style={{ fontWeight: 500 }}>{props.managerName || '-'}</span>
          </div>
          <div style={{ marginBottom: '2px' }}>
            예약 기기:{' '}
            <span style={{ fontWeight: 500 }}>
              {props.hearingAidInfoList?.[0]?.productDetailData?.productName ||
                '-'}
            </span>
          </div> */}
          <div style={{ whiteSpace: 'pre-line' }}>
            메모: {props.desc || '-'}
          </div>
          <div style={{ whiteSpace: 'pre-line' }}>
            예약 시간: {dayjs(props.reserveAt).format('HH:mm')} ~{' '}
            {dayjs(props.reserveEndAt).format('HH:mm')}
          </div>
        </div>
      ),
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    setTooltip((prev) => ({
      ...prev,
      x: e.clientX + 10,
      y: e.clientY + 10,
    }));
  };

  const handleMouseLeave = () => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  };

  const highlightTodayColumn = useCallback(() => {
    const todayStr = dayjs().format('YYYY-MM-DD');

    // 오늘 컬럼 선택
    const col = document.querySelector(
      `.fc-timegrid-col[data-date="${todayStr}"]`,
    ) as HTMLElement | null;

    if (!col) return;

    // 컬럼 안의 모든 시간 슬롯에 색 적용
    const slotLanes = col.querySelectorAll(
      '.fc-timegrid-slot, .fc-timegrid-slot-lane',
    ) as NodeListOf<HTMLElement>;

    slotLanes.forEach((lane) => {
      lane.style.backgroundColor = 'rgba(255, 230, 200, 0.4)';
    });
  }, []);

  // const adjustTimeSlotHeight = () => {
  //   const slots = document.querySelectorAll(
  //     '.fc-timegrid-slot-lane',
  //   ) as NodeListOf<HTMLElement>;

  //   slots.forEach((slot) => {
  //     const events = slot.querySelectorAll(
  //       '.fc-timegrid-event',
  //     ) as NodeListOf<HTMLElement>;

  //     events.forEach((event) => {
  //       const height = event.offsetHeight; // ✅ 에러 없음
  //       console.log(height);
  //     });
  //   });
  // };

  const adjustEventHeight = () => {
    const events = document.querySelectorAll(
      '.fc-timegrid-event',
    ) as NodeListOf<HTMLElement>;

    events.forEach((event) => {
      const content = event.querySelector(
        '.fc-event-main',
      ) as HTMLElement | null;

      if (!content) return;

      const h = content.scrollHeight;
      event.style.height = `${Math.max(h + 8, 90)}px`;
    });
  };

  return (
    <div className="" style={{ position: 'relative' }}>
      <div className="">
        <div className={`calendar-sunday-shrink ${styles.calendarWrapper}`}>
          <FullCalendar
            ref={ref}
            locale={'kr'}
            slotMinTime="08:00:00"
            slotMaxTime="22:00:00"
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            // initialView="dayGridMonth"
            initialView="timeGridDay"
            initialDate={searchParams.startDate || undefined} // 뷰 기준 날짜
            events={convertEventList(postMainpageCalendar?.reserveList)}
            /* 겹치는 이벤트 전부 세로로 쌓기 */
            slotEventOverlap={false} // 같은 시간대에 옆으로 겹치지 않게
            eventOverlap={false} // 아예 가로 겹침 금지
            dayMaxEvents={false} // "+more" 버튼 제거
            eventMaxStack={Infinity} // 제한 없이 세로로 쌓기
            eventClick={handleEventClick}
            eventContent={(arg) => {
              const viewType = arg.view.type;
              const event = arg.event;
              if (viewType === 'dayGridMonth') {
                return (
                  <div className="calendar_detail lg important-14px">
                    <div className="calendar_title important-14px">
                      {event.title}
                      <span>{event.extendedProps.type}</span>
                    </div>
                    <div className="calendar_caption important-14px">
                      <img
                        className="me-4px"
                        src={`${process.env.PUBLIC_URL}/assets/icons/cal_user_icon.png`}
                        alt=""
                      />
                      {event.extendedProps.customerAlias ||
                        event.extendedProps.customerName}
                      님
                    </div>
                    <div className="calendar_status important-14px">
                      {event.extendedProps.statusName || '-'}
                    </div>
                    <div
                      className="calendar_desc important-14px"
                      style={{ whiteSpace: 'pre-line' }}
                    >
                      {event.extendedProps.desc}
                    </div>
                  </div>
                );
              } else if (
                viewType === 'timeGridWeek' ||
                viewType === 'timeGridDay'
              ) {
                return (
                  // <div className="calendar_detail sm">
                  //   <div className="calendar_title important-14px">
                  //     {event.title}
                  //     <span>{event.extendedProps.type}</span>
                  //   </div>
                  //   <div className="calendar_caption important-14px">
                  //     <img
                  //       className="me-4px"
                  //       src={`${process.env.PUBLIC_URL}/assets/icons/cal_user_icon.png`}
                  //       alt=""
                  //     />
                  //     {event.extendedProps.customerAlias || event.extendedProps.customerName}
                  //   </div>
                  //   {/* <div className="calendar_caption important-14px">
                  //     {event.title}
                  //     <span>{event.extendedProps.type}</span>
                  //   </div> */}
                  //   <div className="calendar_status important-14px">
                  //     {event.extendedProps.statusName || '-'}
                  //   </div>
                  //   <div
                  //     className="calendar_desc important-14px"
                  //     style={{ whiteSpace: 'pre-line' }}
                  //   >
                  //     {event.extendedProps.desc}
                  //   </div>
                  // </div>

                  <div className="calendar_detail lg important-14px bold">
                    <div className="calendar_title important-14px bold">
                      {event.title}
                      <span className="bold">{event.extendedProps.type}</span>
                    </div>
                    <div className="calendar_caption important-14px bold">
                      <img
                        className="me-4px"
                        src={`${process.env.PUBLIC_URL}/assets/icons/cal_user_icon.png`}
                        alt=""
                      />
                      {event.extendedProps.customerAlias ||
                        event.extendedProps.customerName}
                    </div>
                    <div className="calendar_status important-14px">
                      {event.extendedProps.statusName || '-'}
                    </div>
                    <div
                      className="calendar_desc important-14px"
                      style={{ whiteSpace: 'pre-line' }}
                    >
                      {event.extendedProps.desc}
                    </div>
                  </div>
                );
              }
              return <div className="important-18px">{event.title}</div>;
            }}
            weekends={true}
            headerToolbar={{
              start: 'title today',
              center: '',
              end: 'prev,next',
            }}
            titleFormat={{
              year: 'numeric',
              month: 'long',
              day: undefined, // 일(day) 제거
            }}
            viewDidMount={(arg) => {
              if (arg.view.type === 'timeGridWeek') {
                setSearchParams((prev) => ({ ...prev, mode: 1 }));
              } else if (arg.view.type === 'dayGridMonth') {
                setSearchParams((prev) => ({ ...prev, mode: 2 }));
              }
            }}
            buttonText={{ today: '오늘', month: '월', week: '주', day: '일' }}
            height={'876px'}
            allDaySlot={false}
            slotLabelFormat={{
              hour: '2-digit',
              minute: '2-digit',
              meridiem: 'short',
              hour12: true,
            }}
            eventHint={'long'}
            dayMaxEventRows={4}
            displayEventTime={true}
            dateClick={handleDateClick}
            eventClassNames={(arg) => {
              const ext_props = arg.event.extendedProps;
              if (arg.view.type == 'dayGridMonth') {
                return ['calendar_event lg ' + ext_props.bg];
              } else {
                return ['calendar_event ' + ext_props.bg];
              }
            }}
            dayHeaderContent={(arg) => {
              const date = dayjs(arg.date);
              const weekMap = ['일', '월', '화', '수', '목', '금', '토'];

              return (
                <span>
                  {date.format('D')}일({weekMap[date.day()]})
                </span>
              );
            }}
            dayCellClassNames={(arg) => {
              const classes = [];
              if (arg.isToday) classes.push('active'); // 기존 오늘 스타일
              return classes;
            }}
            // datesSet={(arg) => {
            //   onDateSet(arg);
            //   setTimeout(() => highlightTodayColumn(), 50);
            // }}
            datesSet={(arg) => {
              onDateSet(arg);
              setTimeout(() => {
                highlightTodayColumn();
                // adjustTimeSlotHeight(); // 높이 조정
              }, 50);
            }}
            expandRows={true}
            eventDidMount={() => {
              requestAnimationFrame(adjustEventHeight);
            }}
            dayCellDidMount={(info) => {
              const date = dayjs(info.date);

              // 일요일
              if (date.day() === 0) {
                info.el.style.backgroundColor = 'rgba(255, 240, 240, 0.6)';
              }

              // 오늘 강조 (기존 로직 유지)
              if (info.isToday) {
                info.el.style.backgroundColor = 'rgba(255, 230, 200, 0.4)';
              }
            }}
          />
        </div>
      </div>
      {/* 툴팁 */}
      {tooltip.visible && (
        <div
          style={{
            position: 'fixed', // 절대 위치를 화면 기준으로
            top: tooltip.y,
            left: tooltip.x,
            background: '#fff',
            border: '1px solid #ccc',
            borderRadius: '4px',
            padding: '6px 8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            pointerEvents: 'none', // 툴팁 위에서도 이벤트 막지 않음
            zIndex: 9999,
            whiteSpace: 'pre-line',
          }}
        >
          {tooltip.content}
        </div>
      )}
    </div>
  );
};

export default DashboardCalendar;
