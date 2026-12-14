// components/MyCalendar.tsx
import React, { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid'; // 월간 보기
import timeGridPlugin from '@fullcalendar/timegrid'; // 주간 보기
import interactionPlugin, { DateClickArg } from '@fullcalendar/interaction'; // 클릭 지원
import listPlugin from '@fullcalendar/list'; // 연간 리스트 보기
import { EventInput, EventClickArg } from '@fullcalendar/core';

const CustomCalendar = () => {
    const [events, setEvents] = useState<EventInput[]>([
        { id: '1', title: '미팅', start: '2025-06-25' },
        { id: '2', title: '프로젝트 마감', start: '2025-06-28', end: '2025-06-29' },
    ]);

    const handleDateClick = (arg: DateClickArg) => {
        const title = prompt('일정 제목을 입력하세요');
        if (title) {
            setEvents((prev) => [
                ...prev,
                {
                    id: String(Date.now()),
                    title,
                    start: arg.dateStr,
                },
            ]);
        }
    };

    const handleEventClick = (arg: EventClickArg) => {
        const shouldDelete = window.confirm(`${arg.event.title} 일정을 삭제할까요?`);
        if (shouldDelete) {
            arg.event.remove();
        }
    };

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <FullCalendar
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
                initialView="dayGridMonth"
                headerToolbar={{
                    left: 'prev,next today',
                    center: 'title',
                    right: 'dayGridMonth,timeGridWeek,timeGridDay,listYear',
                }}
                views={{
                    listYear: {
                        type: 'list',
                        duration: { years: 1 },
                        buttonText: '연간 보기',
                    },
                }}
                events={events}
                dateClick={handleDateClick}
                eventClick={handleEventClick}
                selectable={true}
                editable={true}
                height="auto"
            />
        </div>
    );
};

export default CustomCalendar;
