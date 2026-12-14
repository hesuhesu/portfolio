import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import dayjs from 'dayjs';
import { useCallback, useMemo, useRef, useState } from 'react';
import { getMainpageMemoDetailApi } from '../../../api/dashboard/dashboard';
import { purposeBracketLabel } from '../../../common/constants/reservePurpose';
import useGoToNavigation from '../../../common/hooks/useGoNavigation';
import { useModal } from '../../../common/hooks/useModal';
import { MainpageMemo, PostMainpageCalendarApiForm } from '../interface';
import usePostMainpageMemoCheck from '../hooks/usePostMainpageMemoCheck';
import usePostMainpageMemoUncheck from '../hooks/usePostMainpageMemoUncheck';
import DashboardMemoModal from '../mod/DashboardMemoModal';
import DashboardMemoWrite from '../mod/DashboardMemoWrite';
import DashboardReserve from '../mod/DashboardReserve';

/** 오전 8시 직전(7~8시) 구간: 1번째·3번째…는 위쪽(07:00~07:30), 2번째·4번째…는 아래(07:30~08:00) */
function convertMemoEventList(memoList: MainpageMemo[] = []) {
  const byDate = new Map<string, MainpageMemo[]>();
  memoList.forEach((m) => {
    const d = dayjs(m.date).format('YYYY-MM-DD');
    if (!byDate.has(d)) byDate.set(d, []);
    byDate.get(d)!.push(m);
  });

  const flat: any[] = [];
  const startTimeMap: Record<string, number> = {};

  byDate.forEach((memos, dateStr) => {
    const sorted = [...memos].sort((a, b) => {
      const ta = a.createdAt ? dayjs(a.createdAt).valueOf() : 0;
      const tb = b.createdAt ? dayjs(b.createdAt).valueOf() : 0;
      if (ta !== tb) return ta - tb;
      return (a.memoId ?? 0) - (b.memoId ?? 0);
    });
    sorted.forEach((memo, index) => {
      const isTopRow = index % 2 === 0;
      const start = `${dateStr}T${isTopRow ? '07:00:00' : '07:30:00'}`;
      const end = `${dateStr}T${isTopRow ? '07:30:00' : '08:00:00'}`;
      const startKey = dayjs(start).format('YYYY-MM-DD HH:mm');
      startTimeMap[startKey] = (startTimeMap[startKey] || 0) + 1;
      flat.push({
        id: `memo-${memo.memoId}`,
        title: '',
        start,
        end,
        extendedProps: {
          ...memo,
          kind: 'dashboardMemo' as const,
          desc: memo.memo,
          type: '[일반]',
          slotCount: 0,
        },
      });
    });
  });

  return flat.map((ev) => {
    const key = dayjs(ev.start).format('YYYY-MM-DD HH:mm');
    return {
      ...ev,
      extendedProps: {
        ...ev.extendedProps,
        slotCount: startTimeMap[key] || 1,
      },
    };
  });
}

const DashboardCalendar = ({
  searchParams,
  setSearchParams,
  postMainpageCalendar,
  mainpageMemoList,
  selectfranchiseId,
  selectfranchiseName,
}: {
  searchParams: PostMainpageCalendarApiForm;
  setSearchParams: React.Dispatch<
    React.SetStateAction<PostMainpageCalendarApiForm>
  >;
  postMainpageCalendar: any;
  mainpageMemoList: MainpageMemo[];
  selectfranchiseId: number | null;
  selectfranchiseName: string;
}) => {
  const ref = useRef<FullCalendar>(null);
  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const memoCheckMutation = usePostMainpageMemoCheck();
  const memoUncheckMutation = usePostMainpageMemoUncheck();

  // useEffect(() => {
  //   const reserveList = postMainpageCalendar?.reserveList || [];
  //   setEvents(convertEventList(postMainpageCalendar?.reserveList));
  // }, [postMainpageCalendar]);

  const adjustTimeSlotHeight = () => {
    const colEls = document.querySelectorAll('.fc-timegrid-col'); // 각 컬럼
    colEls.forEach((col) => {
      const slots = col.querySelectorAll(
        '.fc-timegrid-slot-lane',
      ) as NodeListOf<HTMLElement>;
      slots.forEach((slot) => {
        // slot 안의 이벤트 개수 확인
        const eventsInSlot = slot.querySelectorAll('.fc-event').length;

        // 최소 높이
        const baseHeight = 44;

        // 3개 이상이면 높이 2배, 5개 이상이면 3배 ...
        let multiplier = 1;
        if (eventsInSlot >= 3) {
          multiplier = Math.ceil(eventsInSlot / 2);
        }

        slot.style.height = `${baseHeight * multiplier}px`;
      });
    });
  };

  // 기존 convertEventList 수정
  const convertEventList = (reserveList: any[] = []) => {
    const events: any[] = [];
    const startTimeMap: Record<string, number> = {}; // 시작시간별 카운트

    // 1. 전체 이벤트 수집
    reserveList.forEach((item, idx) => {
      const { reserveDataList } = item;
      if (Array.isArray(reserveDataList)) {
        reserveDataList.forEach((reserve, i) => {
          const startKey = dayjs(reserve.reserveAt).format('YYYY-MM-DD HH:mm');
          startTimeMap[startKey] = (startTimeMap[startKey] || 0) + 1;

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
                : reserve.statusName === '예약' || reserve.statusName === '출장'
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

    // 2. 각 이벤트에 slotCount 추가
    return events.map((ev) => {
      const key = dayjs(ev.start).format('YYYY-MM-DD HH:mm');
      return {
        ...ev,
        extendedProps: {
          ...ev.extendedProps,
          slotCount: startTimeMap[key] || 1, // 같은 시간대의 개수
        },
      };
    });
  };

  const calendarEvents = useMemo(() => {
    const reserveEvents = convertEventList(postMainpageCalendar?.reserveList);
    if (searchParams.mode !== 1) {
      return reserveEvents;
    }
    return [...reserveEvents, ...convertMemoEventList(mainpageMemoList)];
  }, [postMainpageCalendar?.reserveList, mainpageMemoList, searchParams.mode]);

  // 현재 달 범위 변경
  const onDateSet = (arg: any) => {
    const startDate = dayjs(arg.start).format('YYYY-MM-DD');
    const endDate = dayjs(arg.end).format('YYYY-MM-DD');

    // 뷰 기준 날짜 → 달력 재렌더 시 initialDate 등에 사용
    const currentStart = dayjs(arg.view.currentStart).format('YYYY-MM-DD');

    setSearchParams((prev: PostMainpageCalendarApiForm) => ({
      ...prev,
      startDate,
      endDate,
      viewDate: currentStart, // 새로고침 시 initialDate 용
    }));
  };

  const handleDateClick = (arg: any) => {
    // 주간/일간 뷰에서 08:00 이전 슬롯: 메모 등록 모달
    if (
      (arg?.view?.type === 'timeGridWeek' ||
        arg?.view?.type === 'timeGridDay') &&
      dayjs(arg?.date).isValid() &&
      dayjs(arg.date).hour() < 8
    ) {
      const memoDateStr =
        arg.dateStr && String(arg.dateStr).length >= 10
          ? String(arg.dateStr).slice(0, 10)
          : dayjs(arg.date).format('YYYY-MM-DD');
      handleModal({
        isOpen: true,
        noHeader: true,
        className: 'my_modal',
        modalSize: 'md',
        contents: (
          <DashboardMemoWrite
            searchParams={searchParams}
            setSearchParams={setSearchParams}
            franchiseId={selectfranchiseId}
            selectfranchiseName={selectfranchiseName}
            initialDateStr={memoDateStr}
          />
        ),
        type: '',
        depth: 1,
      });
      return;
    }

    const zeroTimeStr = `${arg.dateStr}`;
    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'my_modal',
      modalSize: 'md',
      contents: (
        <DashboardReserve
          searchParams={searchParams}
          setSearchParams={setSearchParams}
          franchiseId={selectfranchiseId}
          selectfranchiseName={selectfranchiseName}
          initialReserveAt={zeroTimeStr}
        />
      ),
      type: '',
      depth: 1,
    });
  };

  const openMemoDetailModal = useCallback(
    async (memoId: number) => {
      try {
        const res = await getMainpageMemoDetailApi(memoId);
        if (String(res?.data?.code) !== '0000') {
          handleModal({
            isOpen: true,
            type: 'error',
            contents:
              (res?.data as { message?: string })?.message ??
              '메모를 불러오지 못했습니다.',
          });
          return;
        }
        const detail = res.data.result;
        if (!detail) {
          handleModal({
            isOpen: true,
            type: 'error',
            contents: '메모 정보가 없습니다.',
          });
          return;
        }
        handleModal({
          isOpen: true,
          noHeader: true,
          type: '',
          className: 'my_modal',
          modalSize: 'md',
          depth: 1,
          contents: (
            <DashboardMemoModal
              memo={detail}
              onConfirmCheck={() => memoCheckMutation.mutate(memoId)}
              confirmLoading={memoCheckMutation.isPending}
              onUncheck={() => memoUncheckMutation.mutate(memoId)}
              uncheckLoading={memoUncheckMutation.isPending}
              onCustomerView={() => {
                resetModal(1);
                goToNavigation(
                  `customer/management/${detail.customerId}`,
                  {},
                  false,
                );
              }}
            />
          ),
        });
      } catch {
        handleModal({
          isOpen: true,
          type: 'error',
          contents: '메모를 불러오지 못했습니다.',
        });
      }
    },
    [
      goToNavigation,
      handleModal,
      memoCheckMutation,
      memoUncheckMutation,
      resetModal,
    ],
  );

  const handleEventClick = (clickInfo: any) => {
    const card = clickInfo.event.extendedProps;
    if (card?.kind === 'dashboardMemo' && card.memoId) {
      clickInfo.jsEvent?.preventDefault?.();
      void openMemoDetailModal(Number(card.memoId));
      return;
    }
    if (card?.customerId) {
      goToNavigation(
        `customer/management/${card.customerId}?rs=${card.reserveId ?? ''}`,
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
  const memoTooltipRequestIdRef = useRef(0);
  const memoDetailCacheRef = useRef<Record<number, MainpageMemo>>({});

  const renderTooltipContent = (isDashboardMemo: boolean, props: any) => (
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
      {isDashboardMemo ? (
        <>
          <div style={{ fontWeight: 700 }}>
            고객명 : {props.customerAlias || (props.customerName ?? '-')} [일반]
          </div>
          <div style={{ marginTop: '8px', whiteSpace: 'pre-line' }}>
            메모 : {props.memo ?? '-'}
          </div>
        </>
      ) : (
        <>
          <div style={{ fontWeight: 600, marginBottom: '4px' }}>
            고객명: {props.customerAlias || props.customerName || '고객 없음'}
            {props.type || '-'}
          </div>
          <div style={{ whiteSpace: 'pre-line' }}>
            메모: {props.desc || '-'}
          </div>
          <div style={{ whiteSpace: 'pre-line' }}>
            예약 시간: {dayjs(props.reserveAt).format('HH:mm')} ~{' '}
            {dayjs(props.reserveEndAt).format('HH:mm')}
          </div>
        </>
      )}
    </div>
  );

  const handleMouseEnter = (e: React.MouseEvent, props: any) => {
    const isDashboardMemo = props.kind === 'dashboardMemo';
    const requestId = ++memoTooltipRequestIdRef.current;
    setTooltip({
      visible: true,
      x: e.clientX + 10, // 화면 기준 마우스 X
      y: e.clientY + 10, // 화면 기준 마우스 Y
      content: renderTooltipContent(isDashboardMemo, props),
    });

    if (!isDashboardMemo || !props.memoId) return;

    const memoId = Number(props.memoId);
    const cached = memoDetailCacheRef.current[memoId];
    if (cached) {
      setTooltip((prev) =>
        prev.visible && memoTooltipRequestIdRef.current === requestId
          ? {
              ...prev,
              content: renderTooltipContent(true, { ...props, ...cached }),
            }
          : prev,
      );
      return;
    }

    void getMainpageMemoDetailApi(memoId)
      .then((res) => {
        if (String(res?.data?.code) !== '0000' || !res.data.result) return;
        memoDetailCacheRef.current[memoId] = res.data.result;
        setTooltip((prev) =>
          prev.visible && memoTooltipRequestIdRef.current === requestId
            ? {
                ...prev,
                content: renderTooltipContent(true, {
                  ...props,
                  ...res.data.result,
                }),
              }
            : prev,
        );
      })
      .catch(() => undefined);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    setTooltip((prev) => ({
      ...prev,
      x: e.clientX + 10,
      y: e.clientY + 10,
    }));
  };

  const handleMouseLeave = () => {
    memoTooltipRequestIdRef.current += 1;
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

  // 같은 시작(top) 가진 harness 그룹을 균등 분배
  const fixHarnessGroups = () => {
    // 각 컬럼마다 처리
    document.querySelectorAll('.fc-timegrid-col').forEach((col) => {
      const colRect = (col as HTMLElement).getBoundingClientRect();
      const harnesses = Array.from(
        col.querySelectorAll('.fc-timegrid-event-harness'),
      ) as HTMLElement[];

      if (harnesses.length === 0) return;

      // top(px)을 반올림해서 그룹화 (소수점 오차 방지)
      const groups = harnesses.reduce<Record<number, HTMLElement[]>>(
        (acc, h) => {
          const top = Math.round(h.getBoundingClientRect().top);
          if (!acc[top]) acc[top] = [];
          acc[top].push(h);
          return acc;
        },
        {},
      );

      // 각 그룹별로 균등 분배
      Object.values(groups).forEach((group) => {
        const count = group.length;
        if (count === 1) {
          // 1개면 초기화(FullCalendar가 계산한 값 사용) — 혹은 100%로 채우고 싶다면 주석 해제
          // const h = group[0];
          // h.style.left = '0';
          // h.style.width = '100%';
          return;
        }

        // 균등 분배: i번째는 left = (i/count)*100%, width = (100/count)%
        group.forEach((h, i) => {
          // harness 내부의 이벤트 카드에도 동일 비율 적용 (안정성)
          (h as HTMLElement).style.left = `${(i * 100) / count}%`;
          (h as HTMLElement).style.width = `${100 / count}%`;
          // 자식 이벤트 요소(실제 카드)는 harness 안에서 꽉 채우도록 조정
          const innerEvent = h.querySelector(
            '.fc-timegrid-event',
          ) as HTMLElement | null;
          if (innerEvent) {
            innerEvent.style.left = '0';
            innerEvent.style.width = '100%';
            // 필요하면 소수점 보정(겹침 방지)
            innerEvent.style.boxSizing = 'border-box';
          }
        });
      });
    });
  };

  return (
    <div className="card mycard" style={{ position: 'relative' }}>
      <div className="card-body">
        <div className="calendar-sunday-shrink">
          <FullCalendar
            ref={ref}
            locale={'kr'}
            // 앞쪽 메모 구간(07:00~08:00) 자체를 UI에서 숨기기 위해 08시부터 표시
            slotMinTime="07:00:00"
            slotMaxTime="22:00:00"
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            // initialView="dayGridMonth"
            initialView={
              searchParams.mode === 1 ? 'timeGridWeek' : 'dayGridMonth'
            }
            eventDisplay="block" // 중요
            eventOrder="start,-duration" // 시간 순서 고정
            initialDate={searchParams.viewDate || undefined} // 뷰 기준 날짜
            events={calendarEvents}
            /* 겹치는 이벤트 전부 세로로 쌓기 */
            slotEventOverlap={true} // 같은 시간대에 옆으로 겹치지 않게
            eventOverlap={true} // 아예 가로 겹침 금지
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
                const second = event.extendedProps.slotCount > 2; // 2개 초과
                const isMany = event.extendedProps.slotCount > 4; // 4개 초과 여부
                return (
                  <div className="calendar_detail sm h-22px">
                    <div
                      className={
                        'calendar_title ' +
                        (second ? 'important-12px' : 'important-14px') +
                        ' h-50px'
                      }
                    >
                      {!second && (
                        <img
                          className="me-4px"
                          src={`${process.env.PUBLIC_URL}/assets/icons/cal_user_icon.png`}
                          alt=""
                        />
                      )}
                      {event.extendedProps.customerAlias ||
                        event.extendedProps.customerName}
                      {!second && <span>{event.extendedProps.type}</span>}
                    </div>
                    {/* <div className="calendar_caption important-14px">
                      {event.title}
                      <span>{event.extendedProps.type}</span>
                    </div> */}
                  </div>
                );
              }
              return <div className="important-18px">{event.title}</div>;
            }}
            weekends={true}
            headerToolbar={{
              start: 'prev,next',
              center: 'title today',
              end: 'dayGridMonth,timeGridWeek',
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
            // dayMaxEvents={2}
            dateClick={handleDateClick}
            eventClassNames={(arg) => {
              const ext_props = arg.event.extendedProps;
              if (ext_props?.kind === 'dashboardMemo') {
                return [
                  'calendar_event',
                  'memo',
                  ...(ext_props.isCheck === true ? ['memo-is-check'] : []),
                ];
              }
              if (arg.view.type == 'dayGridMonth') {
                return ['calendar_event lg ' + ext_props.bg];
              } else {
                return ['calendar_event ' + ext_props.bg];
              }
            }}
            dayHeaderClassNames={(arg) => {
              const classes = [];
              if (arg.date.getDay() === 0) classes.push('fc-day-sun');
              return classes;
            }}
            dayCellClassNames={(arg) => {
              const classes = [];
              if (arg.isToday) classes.push('active'); // 기존 오늘 스타일
              if (arg.date.getDay() === 0) classes.push('fc-sunday-col'); // 일요일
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
                adjustTimeSlotHeight(); // 높이 조정
                fixHarnessGroups(); // ← 추가: 그룹 너비 보정
              }, 50);
            }}
            expandRows={true}
            eventDidMount={(info) => {
              const el = info.el;
              const props = info.event.extendedProps;

              const onEnter = (e: MouseEvent) =>
                handleMouseEnter(e as any, props);
              const onMove = (e: MouseEvent) => handleMouseMove(e as any);
              const onLeave = () => handleMouseLeave();

              el.addEventListener('mouseenter', onEnter);
              el.addEventListener('mousemove', onMove);
              el.addEventListener('mouseleave', onLeave);

              // 이벤트가 실제로 그려진 직후 → 여기서 강제 보정
              setTimeout(() => {
                fixHarnessGroups();
                adjustTimeSlotHeight();
              }, 10);

              // cleanup
              return () => {
                el.removeEventListener('mouseenter', onEnter);
                el.removeEventListener('mousemove', onMove);
                el.removeEventListener('mouseleave', onLeave);
              };
            }}
            dayCellDidMount={(info) => {
              if (info.date.getDay() === 0) {
                info.el.classList.add('fc-sunday-col');
              }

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
