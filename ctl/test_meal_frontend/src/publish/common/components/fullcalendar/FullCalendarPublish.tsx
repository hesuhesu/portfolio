import type {
  DatesSetArg,
  EventInput,
  EventMountArg,
} from '@fullcalendar/core';
import koLocale from '@fullcalendar/core/locales/ko';
import dayGridPlugin from '@fullcalendar/daygrid';
import listPlugin from '@fullcalendar/list';
import FullCalendar from '@fullcalendar/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import TotalBtnPublish from '../button/TotalBtnPublish';

// ── 타입 ──
interface Category {
  id: string;
  label: string;
  color: string;
  bg: string;
  group: 'main' | 'sub';
}

interface CalEvent {
  id: string;
  title: string;
  cat: string;
  start: string;
  end?: string;
  allDay?: boolean;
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
const SAMPLE_EVENTS: CalEvent[] = [
  {
    id: '1',
    title: '시스템 일정',
    cat: 'system',
    start: '2026-03-18',
    allDay: true,
  },
  {
    id: '2',
    title: '교육 및 훈련',
    cat: 'training',
    start: '2026-03-18T09:00',
    end: '2026-03-18T10:00',
  },
  {
    id: '3',
    title: '오전 10시 사내행사',
    cat: 'company',
    start: '2026-03-18T10:00',
    end: '2026-03-18T11:00',
  },
  {
    id: '4',
    title: '법적신고/제출',
    cat: 'legal',
    start: '2026-03-18T11:00',
    end: '2026-03-18T14:00',
  },
  {
    id: '5',
    title: '시설 정기 점검',
    cat: 'facility',
    start: '2026-03-18T15:00',
    end: '2026-03-18T18:00',
  },
  {
    id: '6',
    title: '시스템 일정',
    cat: 'system',
    start: '2026-03-20',
    allDay: true,
  },
  {
    id: '7',
    title: '교육 및 훈련',
    cat: 'training',
    start: '2026-03-20T09:00',
    end: '2026-03-20T10:00',
  },
  {
    id: '8',
    title: '오전 10시 사내행사',
    cat: 'company',
    start: '2026-03-20T10:00',
    end: '2026-03-20T11:00',
  },
  {
    id: '9',
    title: '법적신고/제출',
    cat: 'legal',
    start: '2026-03-20T11:00',
    end: '2026-03-20T14:00',
  },
  {
    id: '10',
    title: '시설 정기 점검',
    cat: 'facility',
    start: '2026-03-20T15:00',
    end: '2026-03-20T18:00',
  },
  {
    id: '11',
    title: '오전 11시-오후 2시 시스템 일정',
    cat: 'system',
    start: '2026-03-23',
    end: '2026-03-27',
  },
  {
    id: '12',
    title: '법적신고/제출',
    cat: 'legal',
    start: '2026-03-29T11:00',
    end: '2026-03-29T14:00',
  },
];

// ── 메인 컴포넌트 ──
export default function FullCalendarPublish() {
  const calRef = useRef<any>(null);
  const calBodyRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<'dayGridMonth' | 'listMonth'>(
    'dayGridMonth',
  );
  const [title, setTitle] = useState('');
  const [enabled, setEnabled] = useState<Set<string>>(
    () => new Set(CATEGORIES.map((c) => c.id)),
  );
  const [allChecked, setAllChecked] = useState(true);
  const [events, setEvents] = useState<CalEvent[]>(SAMPLE_EVENTS);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    title: '',
    cat: 'system',
    date: '',
    start: '09:00',
    end: '10:00',
    allDay: false,
  });

  // FullCalendar 이벤트로 변환
  const fcEvents: EventInput[] = useMemo(
    () =>
      events
        .filter((e) => enabled.has(e.cat))
        .map((e) => {
          const c = getCat(e.cat);
          return {
            id: e.id,
            title: e.title,
            start: e.start,
            end: e.end,
            allDay: e.allDay ?? false,
            backgroundColor: c?.bg,
            borderColor: 'transparent',
            textColor: c?.color,
            extendedProps: { cat: e.cat },
          };
        }),
    [events, enabled],
  );

  const handleEventMount = (info: EventMountArg) => {
    const c = getCat(info.event.extendedProps.cat as string);
    if (!c) return;

    if (info.view.type === 'dayGridMonth') {
      Object.assign(info.el.style, {
        borderRadius: '4px',
        border: 'none',
        fontSize: '15px',
        fontWeight: '500',
        padding: '4.5px 12px',
      });

      const titleEl = info.el.querySelector('.fc-event-title') as HTMLElement;
      if (titleEl) titleEl.style.color = c.color;
      const mainEl = info.el.querySelector('.fc-event-main') as HTMLElement;
      if (mainEl) mainEl.style.color = c.color;
      const timeEl = info.el.querySelector('.fc-event-time') as HTMLElement;
      if (timeEl) timeEl.style.color = c.color;
    }

    if (info.view.type === 'listMonth') {
      const dot = info.el.querySelector('.fc-list-event-dot') as HTMLElement;
      if (dot) dot.style.borderColor = c.color;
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

      // 이미 day-top에 들어가 있으면 스킵
      if (dayTop.contains(moreLink)) return;

      // day-top으로 이동 (fc-daygrid-day-bottom에서 빠져나옴)
      dayTop.appendChild(moreLink);

      // 원래 비어 있는 day-bottom 숨기기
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

      // popover 감지 → body로 이동 + 위치 보정
      if (!calBodyRef.current) return;
      const popover = calBodyRef.current.querySelector(
        '.fc-popover',
      ) as HTMLElement | null;
      if (popover && !popover.dataset.portaled) {
        popover.dataset.portaled = 'true';

        // 현재 absolute 좌표를 화면 좌표로 변환
        const rect = popover.getBoundingClientRect();
        const calBodyRect = calBodyRef.current.getBoundingClientRect();

        // body로 이동
        document.body.appendChild(popover);

        // fixed로 전환
        popover.style.position = 'fixed';
        popover.style.zIndex = '9999';
        popover.style.margin = '0';

        // 뷰포트 내 위치 계산
        let top = rect.top;
        let left = rect.left;
        const popW = popover.offsetWidth;
        const popH = popover.offsetHeight;

        // cal-body 영역 안에서만 보이도록 제한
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

        // 닫기 버튼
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

        // 스크롤 시 popover 닫기
        const handleScroll = () => {
          popover.remove();
          document.removeEventListener('mousedown', handleOutsideClick);
          calBodyRef.current?.removeEventListener('scroll', handleScroll);
          window.removeEventListener('scroll', handleScroll, true);
        };
        calBodyRef.current?.addEventListener('scroll', handleScroll);
        window.addEventListener('scroll', handleScroll, true);

        // 바깥 클릭 시 닫기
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
    setTitle(api.view.title);
    setTimeout(() => {
      equalizeRowHeights();
      relocateMoreLinks();
    }, 50);
  };

  const switchView = (v: 'dayGridMonth' | 'listMonth') => {
    setView(v);
    const api = calRef.current?.getApi();
    if (api) {
      api.changeView(v);
      setTitle(api.view.title);
      setTimeout(() => {
        equalizeRowHeights();
        relocateMoreLinks();
      }, 50);
    }
  };

  // 카테고리 토글
  const toggleCat = (id: string) => {
    setEnabled((prev) => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      setAllChecked(n.size === CATEGORIES.length);
      return n;
    });
  };

  const toggleAll = () => {
    if (allChecked) {
      setEnabled(new Set());
      setAllChecked(false);
    } else {
      setEnabled(new Set(CATEGORIES.map((c) => c.id)));
      setAllChecked(true);
    }
  };

  // 일정 추가
  const addEvent = () => {
    if (!form.title.trim()) return;
    const newEvent: CalEvent = {
      id: Date.now().toString(),
      title: form.title,
      cat: form.cat,
      start: form.allDay ? form.date : `${form.date}T${form.start}`,
      end: form.allDay ? undefined : `${form.date}T${form.end}`,
      allDay: form.allDay,
    };
    setEvents((prev) => [...prev, newEvent]);
    setShowModal(false);
    setForm({
      title: '',
      cat: 'system',
      date: '',
      start: '09:00',
      end: '10:00',
      allDay: false,
    });
  };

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

  const mainCats = CATEGORIES.filter((c) => c.group === 'main');
  const subCats = CATEGORIES.filter((c) => c.group === 'sub');

  return (
    <div className='cal-wrap'>
      {/* 사이드바 */}
      <div className='cal-sidebar'>
        <div className='sidebar-title'>
          <span>캘린더 분류</span>
          <TotalBtnPublish btnText='+ 추가' className='color1 w-64px' />
        </div>

        <div className='cat-row cat-row--checkbox' onClick={toggleAll}>
          <input
            type='checkbox'
            className='my_checkbox'
            checked={allChecked}
            onChange={toggleAll}
            onClick={(e) => e.stopPropagation()}
          />
          <span className='cat-label-bold'>전체 선택</span>
        </div>

        <div className='cat-divider' />

        <div className='cat-group'>
          {mainCats.map((cat) => (
            <div
              key={cat.id}
              className={`cat-row cat-row--dot ${!enabled.has(cat.id) ? 'disabled' : ''}`}
              onClick={() => toggleCat(cat.id)}
            >
              <span
                className='cat-dot'
                style={{ backgroundColor: cat.color }}
              />
              <span className='cat-label'>{cat.label}</span>
              {cat.id === 'personal' && (
                <TotalBtnPublish
                  btnText='편집'
                  className='color2 table_btn ml-auto'
                  onClick={(e) => e.stopPropagation()}
                />
              )}
            </div>
          ))}
        </div>

        <div className='cat-divider' />

        <div className='cat-group'>
          {subCats.map((cat) => (
            <div
              key={cat.id}
              className={`cat-row cat-row--dot ${!enabled.has(cat.id) ? 'disabled' : ''}`}
              onClick={() => toggleCat(cat.id)}
            >
              <span
                className='cat-dot'
                style={{ backgroundColor: cat.color }}
              />
              <span className='cat-label'>{cat.label}</span>
              {cat.id === 'extra' && (
                <TotalBtnPublish
                  btnText='편집'
                  className='color2 table_btn ml-auto'
                  onClick={(e) => e.stopPropagation()}
                />
              )}
            </div>
          ))}
        </div>
      </div>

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
          <TotalBtnPublish btnText='+ 일정 등록' className='color1 w-93px' />
        </div>

        {/* cal-body */}
        <div className='cal-body' ref={calBodyRef}>
          <FullCalendar
            ref={calRef}
            plugins={[dayGridPlugin, listPlugin]}
            initialView={view}
            initialDate='2026-04-01'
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
    </div>
  );
}
