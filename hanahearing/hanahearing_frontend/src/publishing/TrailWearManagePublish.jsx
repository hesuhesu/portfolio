import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';
import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import '../../src/fullcalendar.css';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';
export const TrialWearManagePublish = () => {
  const INITIAL_EVENTS = [
    {
      id: 1,
      title: '  L : Beltone IMP962-DRWC RIE (14ch:116/58(MP)-충전형)',
      start: '2025-08-04',
      end: '2025-08-08',
      bg: 'orange2',
      user: '김상철님',
    },
    {
      id: 2,
      title: 'L : Beltone IMP962-DRWC RIE (14ch:116/58(MP)-충전형)',
      start: '2025-08-11',
      end: '2025-08-15',
      bg: 'grey',
      user: '김상철님',
    },
    {
      id: 3,
      title: 'L : Beltone IMP962-DRWC RIE (14ch:116/58(MP)-충전형)',
      start: '2025-08-18',
      end: '2025-08-22',
      bg: 'blue',
      user: '김상철님',
    },
    {
      id: 4,
      title: ' L : Beltone IMP962-DRWC RIE (14ch:116/58(MP)-충전형)​',
      start: '2025-08-25',
      end: '2025-08-29',
      bg: 'green',
      user: '김상철님',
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
              <h3 className="page_title mb-20px">T 착용 관리</h3>
              <div className="filter_wrap lbl_120">
                <div className="d-flex align-items-center justify-content-between">
                  <div className="row w-100">
                    <div className="col-md-3 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          센터명
                        </label>
                        <select className="form-select w-300px">
                          <option>하나히어링 강남점</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-5 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          결제 기간
                        </label>
                        <RangeDatepicker
                          className={'w-135px'}
                          classNameEnd={'w-135px'}
                          showButtons={true}
                        />
                      </div>
                    </div>
                    <div className="col-md-3 col-12"></div>
                  </div>
                  <button className="btn btn-success color-2 w-80px btn_sm ms-20px">
                    <img
                      src={
                        process.env.PUBLIC_URL + '/assets/icons/icon_search.svg'
                      }
                      alt=""
                    />
                    검색
                  </button>
                </div>
              </div>

              <div className="row">
                <div className="col-12 col-md-6">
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
                        // dayCellContent={dayCellContentRender}
                        // dayCellDidMount={arg => {
                        //     if (arg.el) {
                        //     const numberEl = arg.el.querySelector(".fc-daygrid-day-top");
                        //     if (numberEl) {
                        //         (numberEl as HTMLElement).style.flexDirection = "column";
                        //     }
                        //     }
                        // }}
                        eventClassNames={(arg) => {
                          const ext_props = arg.event.extendedProps;
                          if (arg.view.type == 'dayGridMonth') {
                            return ['calendar_event sm ' + ext_props.bg];
                          } else {
                            return ['calendar_event sm ' + ext_props.bg];
                          }
                        }}
                        eventContent={(arg) => {
                          const viewType = arg.view.type;
                          const event = arg.event;
                          // For Month View
                          return {
                            html: `<div class="calendar_detail">
                                              <div class="calendar_title"><span><img class="me-4px mb-3px" src="${process.env.PUBLIC_URL}/assets/icons/cal_user_icon.png" alt="" />${event.extendedProps.user}</span>${event.title}</div>
                                          </div>`,
                          };
                        }}
                        eventClick={(e) => eventClickHandler(e)}
                        select={(e) => selectHandler(e)}
                        dayCellContent={renderDayCellContent}
                      />
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-6">
                  <div className="bluebar_top">
                    <img
                      src={
                        process.env.PUBLIC_URL +
                        '/assets/icons/user_icon_sm.png'
                      }
                      alt=""
                    />
                    <div>
                      김상철님<span></span>2024년 12월 30일 ~ 2025년 1월 3일
                    </div>
                  </div>
                  <div className="card mycard">
                    <div className="card-body">
                      <h3 className="card_heading mb-20px">T 착용 상세</h3>

                      <div className="table_stats">기본정보</div>

                      <table className="table table-bordered mw-unset my_table">
                        <colgroup>
                          <col style={{ width: '196px' }} />
                          <col />
                        </colgroup>
                        <tbody>
                          <tr>
                            <th>접수 일시</th>
                            <td className="p-5px">
                              <input
                                type="datetime-local"
                                className="form-control"
                              />
                            </td>
                          </tr>
                          <tr>
                            <th>상품 정보</th>
                            <td>Starkey 3 Series 110 M-ITC (16ch:110/40-10)</td>
                          </tr>
                          <tr>
                            <th>구분 / 선수금</th>
                            <td className="p-5px">
                              <div className="flex-center-center">
                                <input
                                  type="text"
                                  className="form-control"
                                  disabled
                                />
                                <span className="mx-10px">/</span>
                                <input type="text" className="form-control" />
                                <span className="ms-5px">원</span>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <th>시리얼번호</th>
                            <td>A110-1101</td>
                          </tr>
                          <tr>
                            <th>방향</th>
                            <td>Lt</td>
                          </tr>
                          <tr>
                            <th>체험기간</th>
                            <td></td>
                          </tr>
                          <tr className="h-85px">
                            <th>참고</th>
                            <td className="p-5px">
                              <textarea
                                rows={3}
                                className="form-control h-74px"
                              ></textarea>
                            </td>
                          </tr>
                          <tr>
                            <th>체험 동의서</th>
                            <td className="p-5px">
                              <div className="flex-center-between">
                                <div className="d-flex">
                                  250201 강영로 체험동의서.pdf
                                  <button className="btn btn-default p-0 ms-8px">
                                    <img
                                      src={
                                        process.env.PUBLIC_URL +
                                        '/assets/icons/icon_btn_del_file.svg'
                                      }
                                      alt=""
                                    />
                                  </button>
                                </div>
                                <button className="btn btn-light color-2 w-80px btn_sm">
                                  첨부파일
                                </button>
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <th>신분증 사본</th>
                            <td className="p-5px">
                              <div className="flex-center-between">
                                <div className="d-flex">
                                  강영로 신분증사본.pdf
                                  <button className="btn btn-default p-0 ms-8px">
                                    <img
                                      src={
                                        process.env.PUBLIC_URL +
                                        '/assets/icons/icon_btn_del_file.svg'
                                      }
                                      alt=""
                                    />
                                  </button>
                                </div>
                                <button className="btn btn-light color-2 w-80px btn_sm">
                                  첨부파일
                                </button>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>

                      <div className="flex-center-end mt-20px">
                        <button className="btn btn-primary color-3 w-60px btn_sm">
                          저장
                        </button>
                        <button className="btn btn-light color-4 w-60px btn_sm ms-5px">
                          취소
                        </button>
                      </div>

                      <div className="table_stats mt-20px">결제 정보</div>
                      <table className="table table-bordered mw-unset my_table">
                        <colgroup>
                          <col style={{ width: '196px' }} />
                          <col />
                        </colgroup>
                        <tbody>
                          <tr>
                            <th>결제 방식</th>
                            <td className="p-5px">
                              <select className="form-select" disabled>
                                <option>전액 결제</option>
                              </select>
                            </td>
                          </tr>
                          <tr>
                            <th>결제 금액</th>
                            <td className="p-5px">
                              <div className="flex-center-between">
                                <div className="d-flex align-items-center">
                                  <input
                                    type="text"
                                    className="form-control me-5px"
                                    value={'120,000'}
                                  />
                                  원
                                </div>
                                <button className="btn btn-primary color-3 w-60px btn_sm">
                                  결제
                                </button>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="stats_outer mt-20px">
                    <div className="stats_box black">
                      <div className="title">총 결제 금액</div>
                      <div className="stat">440,000원</div>
                    </div>
                    <div className="stats_box blue">
                      <div className="title">결제 완료 금액</div>
                      <div className="stat">440,000원</div>
                    </div>
                    <div className="stats_box red">
                      <div className="title">미수금</div>
                      <div className="stat">0원</div>
                    </div>
                  </div>
                  <div className="flex-center-end mt-20px">
                    <button className="btn btn-primary w-75px btn_sm">
                      회수확인
                    </button>
                    <button className="btn btn-light color-4 w-75px btn_sm ms-5px">
                      예약취소
                    </button>
                    <button className="btn btn-light color-2 w-60px btn_sm ms-5px">
                      수정
                    </button>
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
