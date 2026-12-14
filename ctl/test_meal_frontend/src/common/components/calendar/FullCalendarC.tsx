import type {
  DatesSetArg,
  EventInput,
  EventMountArg,
} from '@fullcalendar/core';
import koLocale from '@fullcalendar/core/locales/ko';
import dayGridPlugin from '@fullcalendar/daygrid';
import listPlugin from '@fullcalendar/list';
import FullCalendar from '@fullcalendar/react';
import dayjs from 'dayjs';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import AddScheduleModal from '../../../pages/mypage/my-work/calendar/mod/AddScheduleModal';
import { useModal } from '../../hooks/useModal';
import TotalBtn from '../button/TotalBtn';

interface CalEvent {
  id: string;
  title: string;
  categoryId: string;
  categoryLabel: string;
  backgroundColor: string;
  textColor: string;
  start: string;
  end?: string;
  allDay: boolean;
  isShared: boolean;
  content?: string;
}

// ── 타입 ──
interface Category {
  id: string;
  label: string;
  color: string;
  bg: string;
  group: 'main' | 'sub';
}

// ── 카테고리 (그룹 분리) ──
const CATEGORIES: Category[] = [
  {
    id: 'system',
    label: '시스템 일정',
    color: '#FF4C51',
    bg: '#FFE1E1',
    group: 'main',
  },
  {
    id: 'personal',
    label: '나의 일정',
    color: '#40A8FF',
    bg: 'rgb(225, 226, 233)',
    group: 'main',
  },
  {
    id: 'legal',
    label: '법적신고/제출',
    color: '#7367F0',
    bg: '#E9E1FF',
    group: 'sub',
  },
  {
    id: 'facility',
    label: '시설 정기 점검',
    color: '#002768',
    bg: '#E1E7FF',
    group: 'sub',
  },
  {
    id: 'training',
    label: '교육 및 훈련',
    color: '#FEBA5F',
    bg: '#FFF0E1',
    group: 'sub',
  },
  {
    id: 'company',
    label: '사내 행사',
    color: '#00BAD1',
    bg: '#E1FFFF',
    group: 'sub',
  },
  {
    id: 'extra',
    label: '추가 일정',
    color: '#808390',
    bg: '#ECEDF2',
    group: 'sub',
  },
];

const getCat = (id: string) => CATEGORIES.find((c) => c.id === id);

// ── 샘플 이벤트 ──

interface FullCalendarCProps {
  year: number;
  month: number;
  events: CalEvent[];
  onChangeDate: (year: number, month: number) => void;
}

export default function FullCalendarC({
  year,
  month,
  events,
  onChangeDate,
}: FullCalendarCProps) {
  const { handleModal } = useModal();

  const calRef = useRef<any>(null);
  const calBodyRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<'dayGridMonth' | 'listMonth'>(
    'dayGridMonth',
  );
  const [title, setTitle] = useState('');
  const [enabled, setEnabled] = useState<Set<string>>(
    () => new Set(CATEGORIES.map((c) => c.id)),
  );

  // FullCalendar 이벤트로 변환
  // 종일: API는 마지막 날 00:00까지(포함) 의미인데, FullCalendar end는 배타적이라 +1일 필요
  const fcEvents: EventInput[] = useMemo(
    () =>
      events.map((e) => {
        if (e.allDay) {
          const startDay = dayjs(e.start).format('YYYY-MM-DD');
          const inclusiveEnd = e.end ? dayjs(e.end) : dayjs(e.start);
          const endExclusive = inclusiveEnd.add(1, 'day').format('YYYY-MM-DD');
          return {
            id: e.id,
            title: e.title,
            start: startDay,
            end: endExclusive,
            allDay: true,
            backgroundColor: e.backgroundColor,
            borderColor: 'transparent',
            textColor: e.textColor,
            extendedProps: {
              categoryId: e.categoryId,
              content: e.content,
              isShared: e.isShared,
            },
          };
        }
        return {
          id: e.id,
          title: e.title,
          start: e.start,
          end: e.end,
          allDay: false,
          backgroundColor: e.backgroundColor,
          borderColor: 'transparent',
          textColor: e.textColor,
          extendedProps: {
            categoryId: e.categoryId,
            content: e.content,
            isShared: e.isShared,
          },
        };
      }),
    [events],
  );

  const handleEventMount = (info: EventMountArg) => {
    const bg = info.event.backgroundColor;
    const text = info.event.textColor;

    if (info.view.type === 'dayGridMonth') {
      info.el.title = info.event.title;
      const start = info.event.start;
      const end = info.event.end;
      const tooltip =
        !info.event.allDay && start
          ? `${dayjs(start).format('HH:mm')}${end ? `~${dayjs(end).format('HH:mm')}` : ''} ${info.event.title}`
          : info.event.title;
      info.el.title = tooltip;
      Object.assign(info.el.style, {
        borderRadius: '4px',
        border: 'none',
        fontSize: '15px',
        fontWeight: '500',
        padding: '4.5px 12px',
        backgroundColor: bg,
        color: text,
      });

      const titleEl = info.el.querySelector('.fc-event-title') as HTMLElement;
      if (titleEl) titleEl.style.color = text;

      const mainEl = info.el.querySelector('.fc-event-main') as HTMLElement;
      if (mainEl) mainEl.style.color = text;

      const timeEl = info.el.querySelector('.fc-event-time') as HTMLElement;
      if (timeEl) timeEl.style.color = text;
    }

    if (info.view.type === 'listMonth') {
      const dot = info.el.querySelector(
        '.fc-list-event-dot',
      ) as HTMLElement | null;

      if (dot) {
        dot.style.borderColor = bg;
      }
    }
  };

  // "+N more" 텍스트 커스텀
  const moreLinkContent = useCallback((arg: any) => {
    return `+ ${arg.num} more`;
  }, []);

  /**
   * +N more 링크를 fc-daygrid-day-bottom(이벤트 영역 내부)에서
   * fc-daygrid-day-top(날짜 숫자 영역)으로 DOM 이동
   */
  const relocateMoreLinks = useCallback(() => {
    if (!calBodyRef.current) return;

    const cells = calBodyRef.current.querySelectorAll('.fc-daygrid-day');
    cells.forEach((cell) => {
      const dayTop = cell.querySelector(
        '.fc-daygrid-day-top',
      ) as HTMLElement | null;
      const bottom = cell.querySelector(
        '.fc-daygrid-day-bottom',
      ) as HTMLElement | null;
      if (!dayTop || !bottom) return;

      const moreLink = bottom.querySelector(
        '.fc-more-link',
      ) as HTMLElement | null;
      if (!moreLink) return;

      if (dayTop.contains(moreLink)) return;

      dayTop.appendChild(moreLink);
      bottom.style.display = 'none';
    });
  }, []);

  // ── 행 높이 균등 분배 ──
  const equalizeRowHeights = useCallback(() => {
    if (!calBodyRef.current) return;

    // 리스트 뷰일 때는 실행하지 않음
    const api = calRef.current?.getApi();
    if (api && api.view.type === 'listMonth') return;

    const table = calBodyRef.current.querySelector(
      '.fc-scrollgrid-sync-table',
    ) as HTMLTableElement | null;
    if (!table) return;

    const rows = table.querySelectorAll(':scope > tbody > tr');
    if (rows.length === 0) return;

    rows.forEach((row) => {
      (row as HTMLElement).style.height = '';
    });

    const totalHeight = table.clientHeight;
    const rowHeight = Math.floor(totalHeight / rows.length);

    rows.forEach((row) => {
      (row as HTMLElement).style.height = `${rowHeight}px`;
    });
  }, []);

  // ── MutationObserver: more 링크 이동 + popover를 body로 포탈 ──
  useEffect(() => {
    if (!calBodyRef.current) return;

    const observer = new MutationObserver(() => {
      relocateMoreLinks();

      if (!calBodyRef.current) return;
      const popover = calBodyRef.current.querySelector(
        '.fc-popover',
      ) as HTMLElement | null;
      if (popover && !popover.dataset.portaled) {
        popover.dataset.portaled = 'true';

        const rect = popover.getBoundingClientRect();
        const calBodyRect = calBodyRef.current.getBoundingClientRect();

        document.body.appendChild(popover);

        popover.style.position = 'fixed';
        popover.style.zIndex = '9999';
        popover.style.margin = '0';

        let top = rect.top;
        let left = rect.left;
        const popW = popover.offsetWidth;
        const popH = popover.offsetHeight;

        const areaTop = calBodyRect.top;
        const areaBottom = calBodyRect.bottom;
        const areaLeft = calBodyRect.left;
        const areaRight = calBodyRect.right;

        if (left + popW > areaRight) left = areaRight - popW - 8;
        if (left < areaLeft) left = areaLeft + 8;
        if (top + popH > areaBottom) top = areaBottom - popH - 8;
        if (top < areaTop) top = areaTop + 8;

        popover.style.top = `${top}px`;
        popover.style.left = `${left}px`;

        const closeBtn = popover.querySelector(
          '.fc-popover-close',
        ) as HTMLElement | null;
        if (closeBtn) {
          closeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            popover.remove();
            document.removeEventListener('mousedown', handleOutsideClick);
            calBodyRef.current?.removeEventListener('scroll', handleScroll);
          });
        }

        const handleScroll = () => {
          popover.remove();
          document.removeEventListener('mousedown', handleOutsideClick);
          calBodyRef.current?.removeEventListener('scroll', handleScroll);
          window.removeEventListener('scroll', handleScroll, true);
        };
        calBodyRef.current?.addEventListener('scroll', handleScroll);
        window.addEventListener('scroll', handleScroll, true);

        const handleOutsideClick = (e: MouseEvent) => {
          if (!popover.contains(e.target as Node)) {
            popover.remove();
            document.removeEventListener('mousedown', handleOutsideClick);
            calBodyRef.current?.removeEventListener('scroll', handleScroll);
          }
        };
        setTimeout(() => {
          document.addEventListener('mousedown', handleOutsideClick);
        }, 0);
      }
    });

    observer.observe(calBodyRef.current, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [relocateMoreLinks]);

  // datesSet 시 행 높이 균등 + more 링크 재배치
  const handleDatesSet = useCallback(
    (info: DatesSetArg) => {
      setTitle(info.view.title);
      requestAnimationFrame(() => {
        equalizeRowHeights();
        relocateMoreLinks();
      });
    },
    [equalizeRowHeights, relocateMoreLinks],
  );

  // 네비게이션
  const goTo = (dir: 'prev' | 'next') => {
    const api = calRef.current?.getApi();
    if (!api) return;

    dir === 'prev' ? api.prev() : api.next();

    const currentDate = api.getDate();

    onChangeDate(currentDate.getFullYear(), currentDate.getMonth() + 1);

    setTitle(api.view.title);

    setTimeout(() => {
      equalizeRowHeights();
      relocateMoreLinks();
    }, 50);
  };

  const switchView = (v: 'dayGridMonth' | 'listMonth') => {
    setView(v);

    const api = calRef.current?.getApi();
    if (!api) return;

    api.changeView(v);

    const currentDate = api.getDate();

    onChangeDate(currentDate.getFullYear(), currentDate.getMonth() + 1);

    setTitle(api.view.title);

    setTimeout(() => {
      equalizeRowHeights();
      relocateMoreLinks();
    }, 50);
  };

  useEffect(() => {
    const api = calRef.current?.getApi();
    if (!api) return;

    api.gotoDate(`${year}-${String(month).padStart(2, '0')}-01`);
  }, [year, month]);

  // enabled 변경 시 행 높이 균등 + more 링크 재배치
  useEffect(() => {
    setTimeout(() => {
      equalizeRowHeights();
      relocateMoreLinks();
    }, 50);
  }, [enabled, equalizeRowHeights, relocateMoreLinks]);

  // 윈도우 리사이즈 시에도 행 높이 재계산
  useEffect(() => {
    const handleResize = () => {
      equalizeRowHeights();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [equalizeRowHeights]);

  // 일정 추가
  const handleAddSchedule = () => {
    handleModal({
      isOpen: true,
      title: '일정 등록',
      className: 'm_md',
      contents: <AddScheduleModal depth={1} />,
      depth: 1,
      type: '',
    });
  };

  return (
    <>
      {/* 메인 영역 */}
      <div className='cal-main'>
        <div className='cal-header'>
          <div className='header-left'>
            <div className='tab_btn_wrap'>
              <button
                className={`tab-btn ${view === 'dayGridMonth' ? 'active' : ''}`}
                onClick={() => switchView('dayGridMonth')}
              >
                월
              </button>
              <button
                className={`tab-btn w-78px ${view === 'listMonth' ? 'active' : ''}`}
                onClick={() => switchView('listMonth')}
              >
                리스트
              </button>
            </div>
          </div>
          <div className='header-center'>
            <button
              className='nav-btn prev mr-6px'
              onClick={() => goTo('prev')}
            ></button>
            <button
              className='nav-btn next'
              onClick={() => goTo('next')}
            ></button>
            <span className='month-title'>{title}</span>
          </div>
          <TotalBtn
            btnText='+ 일정 등록'
            className='color1 w-93px'
            onClick={handleAddSchedule}
          />
        </div>

        {/* cal-body */}
        <div className='cal-body' ref={calBodyRef}>
          <FullCalendar
            ref={calRef}
            plugins={[dayGridPlugin, listPlugin]}
            initialView={view}
            initialDate={`${year}-${String(month).padStart(2, '0')}-01`}
            locale={koLocale}
            headerToolbar={false}
            height='100%'
            dayMaxEvents={3}
            fixedWeekCount={false}
            moreLinkClick='popover'
            moreLinkContent={moreLinkContent}
            events={fcEvents}
            eventDisplay='block'
            dayHeaderFormat={{ weekday: 'short' }}
            eventDidMount={handleEventMount}
            datesSet={handleDatesSet}
            dayCellContent={(arg) => arg.dayNumberText.replace('일', '')}
          />
        </div>
      </div>
    </>
  );
}
