import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';
import '../../src/fullcalendar.css';
import { useState, useEffect } from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Modal from 'react-bootstrap/Modal';
import CustomDateTimePicker from './common/DateTimePicker';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';

export const DashboardPublish4 = () => {
  const [showOffCanv1, setShowOffCanv1] = useState(false);
  const handleCloseOffCanv1 = () => setShowOffCanv1(false);
  const handleShowOffCanv1 = () => setShowOffCanv1(true);

  const [showOffCanv2, setShowOffCanv2] = useState(false);
  const handleCloseOffCanv2 = () => setShowOffCanv2(false);
  const handleShowOffCanv2 = () => setShowOffCanv2(true);

  const [showOffCanv3, setShowOffCanv3] = useState(false);
  const handleCloseOffCanv3 = () => setShowOffCanv3(false);
  const handleShowOffCanv3 = () => setShowOffCanv3(true);

  const [showOffCanv4, setShowOffCanv4] = useState(false);
  const handleCloseOffCanv4 = () => setShowOffCanv4(false);
  const handleShowOffCanv4 = () => setShowOffCanv4(true);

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

  const [showModal1, setShowModal1] = useState(true);
  const handleCloseModal1 = () => setShowModal1(false);
  const handleShowModal1 = () => setShowModal1(true);

  return (
    <>
      <Modal
        className="my_modal modal_bill w-498px"
        size="md"
        show={showModal1}
        onHide={handleCloseModal1}
        centered
      >
        <Modal.Header closeButton>
          <div className="d-flex align-items-center justify-content-between w-100">
            <Modal.Title>AI 전화 예약 등록</Modal.Title>
            <button className="btn btn-default p-0 me-8px">
              <img
                className="m-0"
                src={process.env.PUBLIC_URL + '/assets/icons/icon_minimize.svg'}
                alt="최소화 버튼"
              />
            </button>
          </div>
        </Modal.Header>
        <Modal.Body>
          <div className="table_stats f-15">기본정보</div>
          <div className="table_scroll">
            <table className="table table-bordered my_table mw-unset w-100">
              <colgroup>
                <col style={{ width: '110px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th rowSpan={3}>고객</th>
                  <td className="p-4px">
                    <form className="frm_row">
                      <input type="text" className="form-control" />
                      <button className="btn btn-success color-2 w-80px btn_sm ms-10px">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_search.svg'
                          }
                          alt=""
                        />
                        검색
                      </button>
                    </form>
                  </td>
                </tr>
                <tr>
                  <td className="p-4px">
                    <div className="frm_row gap-10px">
                      <input type="text" className="form-control" />
                      <input type="text" className="form-control w-100px" />
                      <div className="form-check">
                        <input
                          type="radio"
                          name=""
                          id=""
                          className="form-check-input"
                        />
                        <label className="form-check-label">선택</label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="p-4px">
                    <div className="frm_row gap-10px">
                      <input type="text" className="form-control" />
                      <input type="text" className="form-control w-100px" />
                      <div className="form-check">
                        <input
                          type="radio"
                          name=""
                          id=""
                          className="form-check-input"
                        />
                        <label className="form-check-label">선택</label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>예약 센터</th>
                  <td className="p-4px">
                    <input type="text" className="form-control" disabled />
                  </td>
                </tr>
                <tr>
                  <th>예약 일시</th>
                  <td className="p-4px">
                    <RangeDatepicker
                      rangeWrapperClassName={
                        'd-flex align-items-center range_5px'
                      }
                      format={'datetime-local'}
                      timeIntervals={30}
                      timeIntervalsEnd={30}
                    />
                  </td>
                </tr>
                <tr>
                  <th>보청기 정보</th>
                  <td className="p-4px">
                    <div className="tokens_outer">
                      <ul className="tokens_list">
                        <li>
                          <div>선택한 보청기</div>
                          <button
                            className="btn btn-default p-0"
                            onClick={() => removeHearingAid(idx)}
                          >
                            <img
                              className="m-0"
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/btn_del_send2.png'
                              }
                              alt=""
                            />
                          </button>
                        </li>
                      </ul>
                      <button className="btn btn-success color-2 w-80px btn_sm">
                        선택하기
                      </button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>예약 목적</th>
                  <td className="p-4px">
                    <select className="form-select" value={'일반'}>
                      <option value="일반">일반</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <th>녹음 원본</th>
                  <td className="p-4px">
                    <textarea
                      name=""
                      id=""
                      className="form-control h-117px"
                    ></textarea>
                  </td>
                </tr>
                <tr>
                  <th>예약 내용</th>
                  <td className="p-4px">
                    <input type="text" className="form-control" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer className="flex-center-between py-0">
          <button className="btn btn-primary color-2 btn_sm w-120px me-5px">
            신규 고객 등록
          </button>
          <div className="pagination-container">
            <ul>
              <li className="pg_nav disabled">
                <img
                  src={
                    process.env.PUBLIC_URL +
                    '/assets/icons/pg_prev_disabled.png'
                  }
                  alt="Previous Page"
                  className=""
                />
              </li>
              <li className="med-list">
                <span>1</span>/<span>3</span>
              </li>
              <li className="pg_nav">
                <img
                  src={process.env.PUBLIC_URL + '/assets/icons/pg_next.png'}
                  alt="Next Page"
                  className=""
                />
              </li>
            </ul>
          </div>
          <div className="flex-center-end">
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
            {/* 통화 목록 사이드 버튼 -> className 및 이미지 변경 */}
            <button
              className="btn btn-default b_btn1 sidebtn p-0"
              onClick={handleShowOffCanv1}
            >
              <img
                className="m-0"
                src={process.env.PUBLIC_URL + '/assets/icons/sidebtn_call2.png'}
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
            <button
              className="btn btn-default btn4 sidebtn p-0"
              onClick={handleShowOffCanv4}
            >
              <img
                className="m-0"
                src={process.env.PUBLIC_URL + '/assets/icons/sidebtn_blue.png'}
                alt=""
              />
            </button>

            {/* 260420 AI 전화 예약 등록 추가 */}
            <button className="btn_aicall sidebtn" onClick={handleShowModal1}>
              <img
                className="m-0"
                src={process.env.PUBLIC_URL + '/assets/icons/icon_maximize.svg'}
                alt=""
              />
              <span>
                AI 전화
                <br />
                예약 등록
              </span>
            </button>

            {/* 수정한 통화 목록 사이드바 */}
            <Offcanvas
              className="my_canvas_call canvas1"
              show={showOffCanv1}
              onHide={handleCloseOffCanv1}
              placement={'bottom'}
              backdrop={false}
            >
              <Offcanvas.Header closeButton>
                <Offcanvas.Title className="">
                  <img
                    className="icon"
                    src={
                      process.env.PUBLIC_URL +
                      '/assets/icons/icon_hdr_canv1.png'
                    }
                    alt=""
                  />
                  <div>
                    최근
                    <br />
                    통화 목록
                  </div>
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body>
                <ul className="list_phonebars call_bottom">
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
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(
                    (item) => (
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
                    ),
                  )}
                </ul>
              </Offcanvas.Body>
            </Offcanvas>

            <Offcanvas
              className="my_canvas canvas2 w-573 my_sidebar_573"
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
              <Offcanvas.Body>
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
              className="my_canvas canvas3 w-573 my_sidebar_573"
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
              <Offcanvas.Body>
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

            <Offcanvas
              className="my_canvas canvas4 w-573 my_sidebar_573"
              show={showOffCanv4}
              onHide={handleCloseOffCanv4}
              placement={'end'}
              backdrop={false}
            >
              <Offcanvas.Header closeButton>
                <Offcanvas.Title>
                  <img
                    className="me-15px"
                    src={
                      process.env.PUBLIC_URL +
                      '/assets/icons/icon_hdr_canv4.png'
                    }
                    alt="공지사항 icon"
                  />
                  공지사항
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body>
                <div className="myaccordion active">
                  <div className="myaccordion_header">
                    <div className="card_heading">공지사항 목록</div>
                    <div className="myaccordion_toolbar">
                      <span className="sidebar_more_btn">더보기</span>
                    </div>
                  </div>
                  <div className="myaccordion_content light my_notices_sidebar">
                    <table className="table table-bordered my_table mw-unset w-100">
                      <colgroup>
                        <col style={{ width: '60px' }} />
                        <col style={{ width: '194px' }} />
                        <col style={{ width: '70px' }} />
                        <col style={{ width: '100px' }} />
                        <col />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>제목</th>
                          <th>작성자</th>
                          <th>작성일자</th>
                          <th>조회수</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                          <tr>
                            <td className="text-center">{item + 1}</td>
                            <td className="ellipsis">
                              2024년 사내 업무 시스템 말줄임표 테스트
                            </td>
                            <td className="text-center">민지영</td>
                            <td className="text-center">2025.01.15</td>
                            <td className="text-center">223</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <div className="my-25px">
                      <div className="pagination-container">
                        <ul>
                          <li className="pg_nav disabled">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/pg_first_disabled.png'
                              }
                              alt="First Page"
                              className=""
                            />
                          </li>
                          <li className="pg_nav disabled">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/pg_prev_disabled.png'
                              }
                              alt="Previous Page"
                              className=""
                            />
                          </li>
                          <li className="active">1</li>
                          <li className="">2</li>
                          <li className="">3</li>
                          <li className="">4</li>
                          <li className="">5</li>
                          <li className="pg_nav">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/pg_next.png'
                              }
                              alt="Next Page"
                              className=""
                            />
                          </li>
                          <li className="pg_nav">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/pg_last.png'
                              }
                              alt="Last Page"
                              className=""
                            />
                          </li>
                        </ul>
                      </div>
                    </div>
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
                    dragScroll={true}
                    unselectAuto={true}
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
