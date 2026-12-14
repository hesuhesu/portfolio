import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';
import '../../src/fullcalendar.css';
import { useState, useEffect } from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Modal from 'react-bootstrap/Modal';
import CustomDatepicker from './common/Datepicker';
import CustomDateTimePicker from './common/DateTimePicker';
export const DashboardPublish = () => {
  const [showOffCanv1, setShowOffCanv1] = useState(false);
  const handleCloseOffCanv1 = () => setShowOffCanv1(false);
  const handleShowOffCanv1 = () => setShowOffCanv1(true);

  const [showOffCanv2, setShowOffCanv2] = useState(false);
  const handleCloseOffCanv2 = () => setShowOffCanv2(false);
  const handleShowOffCanv2 = () => setShowOffCanv2(true);

  const [showOffCanv3, setShowOffCanv3] = useState(false);
  const handleCloseOffCanv3 = () => setShowOffCanv3(false);
  const handleShowOffCanv3 = () => setShowOffCanv3(true);

  const [show, setShow] = useState(true);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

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
      <Modal
        className="my_modal modal-525px"
        size="md"
        show={show}
        onHide={handleClose}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>일정 예약</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_stats">기본정보</div>

          <div className="table_scroll">
            <table className="table table-bordered my_table mw-unset">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>고객 이름</th>
                  <td className="p-4px">
                    <div className="d-flex">
                      <input type="text" className="form-control" disabled />
                      <button className="btn btn-success color-2 w-80px btn_sm ms-5px">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_search.svg'
                          }
                          alt=""
                        />
                        검색
                      </button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>예약 센터</th>
                  <td className="p-4px">
                    <select className="form-select" disabled>
                      <option>하나히어링 강남점</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <th>예약 일시</th>
                  {/* <td className="p-4px"><input type="date" className="form-control" /></td> */}
                  <td className="p-4px">
                    <CustomDateTimePicker
                      showTimeSelect
                      type={'date'}
                      className={'form-control date w-100'}
                      name={'testDate1'}
                    />
                  </td>
                </tr>
                <tr>
                  <th>보청기 정보</th>
                  <td className="p-4px">
                    <button className="btn btn-success color-2 w-80px btn_sm">
                      선택하기
                    </button>
                  </td>
                </tr>
                <tr>
                  <th>예약 목적</th>
                  <td className="p-4px">
                    <select className="form-select">
                      <option>일반</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <th>예약 내용</th>
                  <td className="p-4px">
                    <textarea className="form-control h-76px"></textarea>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer className="justify-content-between">
          <button className="btn btn-primary color-2 btn_sm w-120px">
            신규 고객 등록
          </button>
          <div className="d-flex align-items-center m-0">
            <button className="btn btn-primary color-3 btn_sm w-60px">
              저장
            </button>
            <button className="btn btn-light color-4 btn_sm w-60px ms-5px">
              취소
            </button>
          </div>
        </Modal.Footer>
      </Modal>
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
            <button
              className="btn btn-default btn1 sidebtn p-0"
              onClick={handleShowOffCanv1}
            >
              <img
                className="m-0"
                src={process.env.PUBLIC_URL + '/assets/icons/sidebtn_top.png'}
                alt=""
              />
            </button>
            <button
              className="btn btn-default btn2 sidebtn p-0"
              onClick={handleShowOffCanv2}
            >
              <img
                className="m-0"
                src={process.env.PUBLIC_URL + '/assets/icons/sidebtn_green.png'}
                alt=""
              />
            </button>
            <button
              className="btn btn-default btn3 sidebtn p-0"
              onClick={handleShowOffCanv3}
            >
              <img
                className="m-0"
                src={
                  process.env.PUBLIC_URL + '/assets/icons/sidebtn_purple.png'
                }
                alt=""
              />
            </button>

            <Offcanvas
              className="my_canvas canvas1"
              show={showOffCanv1}
              onHide={handleCloseOffCanv1}
              placement={'end'}
              backdrop={false}
            >
              <Offcanvas.Header closeButton>
                <Offcanvas.Title className="d-flex align-items-center w-100 text-center">
                  <img
                    className="me-15px ms-5px"
                    src={
                      process.env.PUBLIC_URL +
                      '/assets/icons/icon_hdr_canv1.png'
                    }
                    alt=""
                  />
                  <div className="w-100">최근 통화 목록</div>
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body>
                <ul className="list_phonebars">
                  <li>
                    <button className="btn btn-default p-0 float-end">
                      <img
                        className="m-0"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/icon-del-phonebar.png'
                        }
                        alt=""
                      />
                    </button>
                    <div className="phonebar_body">
                      <div className="d-flex align-items-center">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon-phone-red.png'
                          }
                          alt=""
                        />
                        <div className="phonebar_content">
                          <div>미등록번호</div>
                          <div>010-7208-2510</div>
                        </div>
                      </div>
                      <button className="btn btn-dark w-54px btn_xs color2 mb-3px me-7px">
                        등록
                      </button>
                    </div>
                  </li>
                  <li>
                    <button className="btn btn-default p-0 float-end">
                      <img
                        className="m-0"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/icon-del-phonebar.png'
                        }
                        alt=""
                      />
                    </button>
                    <div className="phonebar_body">
                      <div className="d-flex align-items-center">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon-phone-red.png'
                          }
                          alt=""
                        />
                        <div className="phonebar_content">
                          <div>미등록번호</div>
                          <div>010-7208-2510</div>
                        </div>
                      </div>
                      <button className="btn btn-dark w-54px btn_xs color2 mb-3px me-7px">
                        등록
                      </button>
                    </div>
                  </li>
                  <li className="dark">
                    <button className="btn btn-default p-0 float-end">
                      <img
                        className="m-0"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/icon-del-phonebar.png'
                        }
                        alt=""
                      />
                    </button>
                    <div className="phonebar_body">
                      <div className="d-flex align-items-center">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon-phone-black.png'
                          }
                          alt=""
                        />
                        <div className="phonebar_content">
                          <div>미등록번호</div>
                          <div>010-7208-2510</div>
                        </div>
                      </div>
                      <button className="btn btn-dark w-54px btn_xs color2 mb-3px me-7px">
                        등록
                      </button>
                    </div>
                  </li>
                  <li>
                    <button className="btn btn-default p-0 float-end">
                      <img
                        className="m-0"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/icon-del-phonebar.png'
                        }
                        alt=""
                      />
                    </button>
                    <div className="phonebar_body">
                      <div className="d-flex align-items-center">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon-phone-red.png'
                          }
                          alt=""
                        />
                        <div className="phonebar_content">
                          <div>미등록번호</div>
                          <div>010-7208-2510</div>
                        </div>
                      </div>
                      <button className="btn btn-dark w-54px btn_xs color2 mb-3px me-7px">
                        등록
                      </button>
                    </div>
                  </li>
                  <li>
                    <button className="btn btn-default p-0 float-end">
                      <img
                        className="m-0"
                        src={
                          process.env.PUBLIC_URL +
                          '/assets/icons/icon-del-phonebar.png'
                        }
                        alt=""
                      />
                    </button>
                    <div className="phonebar_body">
                      <div className="d-flex align-items-center">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon-phone-red.png'
                          }
                          alt=""
                        />
                        <div className="phonebar_content">
                          <div>미등록번호</div>
                          <div>010-7208-2510</div>
                        </div>
                      </div>
                      <button className="btn btn-dark w-54px btn_xs color2 mb-3px me-7px">
                        등록
                      </button>
                    </div>
                  </li>
                </ul>
              </Offcanvas.Body>
            </Offcanvas>

            <Offcanvas
              className="my_canvas canvas2 w-573"
              show={showOffCanv2}
              onHide={handleCloseOffCanv2}
              placement={'end'}
              backdrop={false}
            >
              <Offcanvas.Header closeButton>
                <Offcanvas.Title>
                  <img
                    className="me-15px"
                    src={
                      process.env.PUBLIC_URL +
                      '/assets/icons/icon_hdr_canv2.png'
                    }
                    alt=""
                  />
                  보청기 주문
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body className="px-20px">
                <div className="myaccordion active">
                  <div className="myaccordion_header">
                    <div className="card_heading">보청기 판매</div>
                    <div className="myaccordion_toolbar">
                      <div className="me-20px txt_toolbar">
                        인도완료 <span>1</span>건
                      </div>
                      <button className="btn btn-default p-0 ms-20px">
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/myaccordion_btn_up.png'
                          }
                          alt=""
                        />
                      </button>
                    </div>
                  </div>
                  <div className="myaccordion_content light">
                    <table className="table table-bordered my_table mw-unset w-100">
                      <colgroup>
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '80px' }} />
                        <col />
                        <col style={{ width: '118px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>인도완료일</th>
                          <th>고객명</th>
                          <th>상품명</th>
                          <th>시리얼 번호</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="text-center">2024.11.14</td>
                          <td className="text-center">허성기</td>
                          <td>Starkey Picasso 1000 CIC</td>
                          <td className="text-center">8719182223​</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </Offcanvas.Body>
            </Offcanvas>

            <Offcanvas
              className="my_canvas canvas3 w-573"
              show={showOffCanv3}
              onHide={handleCloseOffCanv3}
              placement={'end'}
              backdrop={false}
            >
              <Offcanvas.Header closeButton>
                <Offcanvas.Title>
                  <img
                    className="me-15px"
                    src={
                      process.env.PUBLIC_URL +
                      '/assets/icons/icon_hdr_canv3.png'
                    }
                    alt=""
                  />
                  제조사 수리
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body className="px-20px">
                <div className="myaccordion active">
                  <div className="myaccordion_header">
                    <div className="card_heading">제조사 수리</div>
                    <div className="myaccordion_toolbar">
                      <div className="me-20px txt_toolbar">
                        인도완료 <span>1</span>건
                      </div>
                      <button className="btn btn-default p-0 ms-20px">
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/myaccordion_btn_up.png'
                          }
                          alt=""
                        />
                      </button>
                    </div>
                  </div>
                  <div className="myaccordion_content light">
                    <table className="table table-bordered my_table mw-unset w-100">
                      <colgroup>
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '80px' }} />
                        <col />
                        <col style={{ width: '118px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>인도완료일</th>
                          <th>고객명</th>
                          <th>상품명</th>
                          <th>시리얼 번호</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="text-center">2024.11.14</td>
                          <td className="text-center">허성기</td>
                          <td>Starkey Picasso 1000 CIC</td>
                          <td className="text-center">8719182223​</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="myaccordion active">
                  <div className="myaccordion_header">
                    <div className="card_heading">제조사 수리</div>
                    <div className="myaccordion_toolbar">
                      <div className="me-20px txt_toolbar">
                        인도완료 <span>1</span>건
                      </div>
                      <button className="btn btn-default p-0 ms-20px">
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/myaccordion_btn_up.png'
                          }
                          alt=""
                        />
                      </button>
                    </div>
                  </div>
                  <div className="myaccordion_content light">
                    <table className="table table-bordered my_table mw-unset w-100">
                      <colgroup>
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '80px' }} />
                        <col />
                        <col style={{ width: '118px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>인도완료일</th>
                          <th>고객명</th>
                          <th>상품명</th>
                          <th>시리얼 번호</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="text-center">2024.11.14</td>
                          <td className="text-center">허성기</td>
                          <td>Starkey Picasso 1000 CIC</td>
                          <td className="text-center">8719182223​</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="myaccordion activex">
                  <div className="myaccordion_header">
                    <div className="card_heading">자체 수리</div>
                    <div className="myaccordion_toolbar">
                      <div className="me-20px txt_toolbar">
                        인도완료 <span>1</span>건
                      </div>
                      <button className="btn btn-default p-0 ms-20px">
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/myaccordion_btn_up.png'
                          }
                          alt=""
                        />
                      </button>
                    </div>
                  </div>
                  <div className="myaccordion_content light">
                    <table className="table table-bordered my_table mw-unset w-100">
                      <colgroup>
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '80px' }} />
                        <col />
                        <col style={{ width: '118px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>인도완료일</th>
                          <th>고객명</th>
                          <th>상품명</th>
                          <th>시리얼 번호</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="text-center">2024.11.14</td>
                          <td className="text-center">허성기</td>
                          <td>Starkey Picasso 1000 CIC</td>
                          <td className="text-center">8719182223​</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="myaccordion activex">
                  <div className="myaccordion_header">
                    <div className="card_heading">수리진행</div>
                    <div className="myaccordion_toolbar">
                      <div className="me-20px txt_toolbar">
                        인도완료 <span>1</span>건
                      </div>
                      <button className="btn btn-default p-0 ms-20px">
                        <img
                          className="m-0"
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/myaccordion_btn_up.png'
                          }
                          alt=""
                        />
                      </button>
                    </div>
                  </div>
                  <div className="myaccordion_content light">
                    <table className="table table-bordered my_table mw-unset w-100">
                      <colgroup>
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '80px' }} />
                        <col />
                        <col style={{ width: '118px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>인도완료일</th>
                          <th>고객명</th>
                          <th>상품명</th>
                          <th>시리얼 번호</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="text-center">2024.11.14</td>
                          <td className="text-center">허성기</td>
                          <td>Starkey Picasso 1000 CIC</td>
                          <td className="text-center">8719182223​</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </Offcanvas.Body>
            </Offcanvas>

            <div className="content_body">
              <h3 className="page_title mb-20px">대시보드</h3>

              <div className="card mycard">
                <div className="card-body">
                  <FullCalendar
                    plugins={[dayGridPlugin, interactionPlugin]}
                    initialView="dayGridMonth"
                    // events={events}
                    locale={'kr'}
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
      </div>
    </>
  );
};
