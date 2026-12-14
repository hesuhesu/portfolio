import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import Modal from 'react-bootstrap/Modal';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import TabContent from 'react-bootstrap/TabContent';
import { useState } from 'react';
import { FooterPublish } from './common/FooterPublish';
import { Tooltip } from 'react-tooltip';

export const ListeningManagePublish = () => {
  const [key, setKey] = useState('tab1');
  const [showModal1, setShowModal1] = useState(false);
  const handleCloseModal1 = () => setShowModal1(false);
  const handleShowModal1 = () => setShowModal1(true);
  const [showModal2, setShowModal2] = useState(false);
  const handleCloseModal2 = () => setShowModal2(false);
  const handleShowModal2 = () => setShowModal2(true);
  const [showModal3, setShowModal3] = useState(false);
  const handleCloseModal3 = () => setShowModal3(false);
  const handleShowModal3 = () => setShowModal3(true);
  const [showModal4, setShowModal4] = useState(false);
  const handleCloseModal4 = () => setShowModal4(false);
  const handleShowModal4 = () => setShowModal4(true);
  const [showModal5, setShowModal5] = useState(false);
  const handleCloseModal5 = () => setShowModal5(false);
  const handleShowModal5 = () => setShowModal5(true);

  return (
    <>
      <Tooltip id="table-tooltip" place="top-start" className="" />

      {/* 질문 관리 Modal */}
      <Modal
        className="my_modal modal_530"
        size="md"
        show={showModal1}
        onHide={handleCloseModal1}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>질문 수정</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_heading mb-15px color-000 f-15">질문 정보</div>
          <div className="table_scroll mb-15px">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>코드</th>
                  <td className="p-5px">
                    <input type="text" className="form-control" disabled />
                  </td>
                </tr>
                <tr>
                  <th>
                    질문 내용 <span className="required">*</span>
                  </th>
                  <td className="p-5px">
                    <textarea
                      type="text"
                      className="form-control border_e9"
                      placeholder="질문내용을 입력해주세요."
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="form-check ps-0px mb-12px">
            <input
              className="form-check-input"
              type="checkbox"
              value=""
              id="mock1"
            />
            <label className="form-check-label text-nowrap" htmlFor="mock1">
              시작 질문으로 설정
            </label>
          </div>
          <div className="form-check ps-0px">
            <input
              className="form-check-input"
              type="checkbox"
              value=""
              id="mock2"
            />
            <label className="form-check-label text-nowrap" htmlFor="mock2">
              복수 응답 허용
            </label>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-3 btn_sm w-60px h-30px">
            저장
          </button>
        </Modal.Footer>
      </Modal>

      <Modal
        className="my_modal modal_530"
        size="md"
        show={showModal2}
        onHide={handleCloseModal2}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>질문 추가</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_heading mb-15px color-000 f-15">질문 정보</div>
          <div className="table_scroll mb-15px">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>코드</th>
                  <td className="p-5px">
                    <input type="text" className="form-control" />
                  </td>
                </tr>
                <tr>
                  <th>
                    질문 내용 <span className="required">*</span>
                  </th>
                  <td className="p-5px">
                    <textarea
                      type="text"
                      className="form-control border_e9"
                      placeholder="질문내용을 입력해주세요."
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="form-check ps-0px mb-12px">
            <input
              className="form-check-input"
              type="checkbox"
              value=""
              id="mock1"
            />
            <label className="form-check-label text-nowrap" htmlFor="mock1">
              시작 질문으로 설정
            </label>
          </div>
          <div className="form-check ps-0px">
            <input
              className="form-check-input"
              type="checkbox"
              value=""
              id="mock2"
            />
            <label className="form-check-label text-nowrap" htmlFor="mock2">
              복수 응답 허용
            </label>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-3 btn_sm w-60px h-30px">
            저장
          </button>
        </Modal.Footer>
      </Modal>

      <Modal
        className="my_modal modal_530"
        size="md"
        show={showModal3}
        onHide={handleCloseModal3}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>질문 문항 추가</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_heading mb-15px color-000 f-15">질문 정보</div>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>
                    문항 내용 <span className="required">*</span>
                  </th>
                  <td className="p-5px">
                    <input type="text" className="form-control" />
                  </td>
                </tr>
                <tr>
                  <th>
                    척도 값 <span className="required">*</span>
                  </th>
                  <td className="p-5px">
                    <input type="text" className="form-control" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-3 btn_sm w-60px h-30px">
            저장
          </button>
        </Modal.Footer>
      </Modal>

      {/* 분기 규칙 Modal */}
      <Modal
        className="my_modal modal_860"
        size="md"
        show={showModal4}
        onHide={handleCloseModal4}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>규칙 추가</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="q_grey_wrap mb-15px">
            <span className="q_bold">질문</span>
            <p>
              주변이 얼마나 시끄럽나요? (1-5, 1: 매우 조용함, 5: 매우 시끄러움)
            </p>
          </div>
          <div className="form-check ps-0px">
            <input
              className="form-check-input"
              type="checkbox"
              value=""
              id="mock1"
            />
            <label className="form-check-label text-nowrap" htmlFor="mock1">
              기본 규칙으로 설정
            </label>
          </div>

          <p className="t-red mt-15px">* 이미 기본 규칙이 있습니다.</p>

          <div className="table_scroll mt-15px">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>
                    이동할 질문 <span className="required">*</span>
                  </th>
                  <td className="py-20px">
                    <div className="form-check mb-15px">
                      <input
                        className="form-check-input"
                        type="radio"
                        value=""
                        id="mockradio1"
                      />
                      <label
                        className="form-check-label text-nowrap"
                        htmlFor="mockradio1"
                      >
                        현재 질문 응답 후 청취기록 종료
                      </label>
                    </div>
                    <div className="form-check mb-15px">
                      <input
                        className="form-check-input"
                        type="radio"
                        value=""
                        id="mockradio2"
                      />
                      <label
                        className="form-check-label text-nowrap"
                        htmlFor="mockradio2"
                      >
                        이동할 질문 선택 - 지금 어디에 계세요?
                      </label>
                    </div>

                    <div className="table_scroll mb-20px">
                      <table className="table table-bordered my_table">
                        <colgroup>
                          <col style={{ width: '60px' }} />
                          <col />
                          <col style={{ width: '100px' }} />
                          <col style={{ width: '100px' }} />
                          <col style={{ width: '100px' }} />
                        </colgroup>
                        <thead>
                          <tr>
                            <th>코드</th>
                            <th>내용</th>
                            <th>시작질문 여부</th>
                            <th>복수응답 여부</th>
                            <th>상태</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[0, 1, 2, 3].map((item) => (
                            <tr
                              className={
                                item == 0 ? 'grey' : item == 3 ? 'orange2' : ''
                              }
                            >
                              <td className="text-center">Q{item + 1}</td>
                              <td className="line-height-140 py-10px">
                                주변이 얼마나 시끄럽나요?
                                <br />
                                (1-5, 1: 매우 조용함, 5: 매우 시끄러움)
                                <div
                                  className="guide_tooltip_icon inline-flex ms-8px"
                                  data-tooltip-id="table-tooltip"
                                  data-tooltip-content="기본 규칙이 설정되지 않았습니다."
                                >
                                  !
                                </div>
                              </td>
                              <td className="text-center">
                                <span className="ox_circle x">X</span>
                              </td>
                              <td className="text-center">
                                <span className="ox_circle o">O</span>
                              </td>
                              <td className="text-center">
                                {item % 2 === 0 ? (
                                  <span className="pill_status h-30px color-3">
                                    비활성
                                  </span>
                                ) : (
                                  <span className="pill_status h-30px color-4">
                                    활성
                                  </span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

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
                  </td>
                </tr>
                <tr>
                  <th>
                    조건 타입 <span className="required">*</span>
                  </th>
                  <td>
                    <div className="d-flex flex-row align-items-center gap-15px">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="mockradio3"
                        />
                        <label
                          className="form-check-label text-nowrap"
                          htmlFor="mockradio3"
                        >
                          일부선택
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="mockradio4"
                        />
                        <label
                          className="form-check-label text-nowrap"
                          htmlFor="mockradio4"
                        >
                          전부선택
                        </label>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>
                    우선 순위 <span className="required">*</span>
                  </th>
                  <td className="py-7px">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="1부터 입력 가능"
                    />
                    <p className="t-red mb-0px mt-10px">
                      * 우선 순위 값이 낮을 수록 조건이 우선적으로 검토됩니다.
                      <br />* 우선 순위가 동일한 규칙이 있을 경우 정상 동작하지
                      않을 수 있습니다.
                    </p>
                  </td>
                </tr>
                <tr>
                  <th>
                    조건 문항 <span className="required">*</span>
                  </th>
                  <td className="py-10px">
                    <div className="grid_2 gap-12px maxh-143px scroller">
                      {Array.from({ length: 20 }).map((_, i) => (
                        <div className="form-check ps-0px">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id={`mockq${i}`}
                          />
                          <label
                            className="form-check-label text-nowrap"
                            htmlFor={`mockq${i}`}
                          >
                            {i + 1}: 매우 조용함
                          </label>
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-3 btn_sm w-60px h-30px">
            저장
          </button>
        </Modal.Footer>
      </Modal>

      {/* 월간 리포트 설정 modal */}
      <Modal
        className="my_modal modal_860"
        size="md"
        show={showModal5}
        onHide={handleCloseModal5}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>월간 리포트 설정</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_scroll mb-20px">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>
                    타입 <span className="required">*</span>
                  </th>
                  <td className="py-15px">
                    <div className="d-flex flex-row align-items-center gap-15px">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="mockradio1"
                        />
                        <label
                          className="form-check-label text-nowrap"
                          htmlFor="mockradio1"
                        >
                          평균
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          value=""
                          id="mockradio2"
                        />
                        <label
                          className="form-check-label text-nowrap"
                          htmlFor="mockradio2"
                        >
                          순위
                        </label>
                      </div>
                    </div>
                    <p className="t-red mb-0px mt-10px">
                      * 평균: 기준 질문의 문항을 기준으로 선택된 척도의 평균값을
                      표시합니다.
                      <br />* 순위: 기준 질문의 문항 응답 수를 표시합니다. 척도
                      질문을 사용하지 않습니다.
                    </p>
                  </td>
                </tr>
                <tr>
                  <th>
                    질문 <span className="required">*</span>
                  </th>
                  <td className="py-10px">
                    <div className="table_scroll mb-20px">
                      <table className="table table-bordered my_table">
                        <colgroup>
                          <col style={{ width: '60px' }} />
                          <col />
                          <col style={{ width: '100px' }} />
                          <col style={{ width: '100px' }} />
                          <col style={{ width: '100px' }} />
                        </colgroup>
                        <thead>
                          <tr>
                            <th>코드</th>
                            <th>내용</th>
                            <th>시작질문 여부</th>
                            <th>복수응답 여부</th>
                            <th>상태</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[0, 1, 2, 3].map((item) => (
                            <tr className={item == 0 ? 'grey' : ''}>
                              <td className="text-center">Q{item + 1}</td>
                              <td className="line-height-140 py-10px">
                                지금 보청기를 착용 중 이신가요?
                                <div
                                  className="guide_tooltip_icon inline-flex ms-8px"
                                  data-tooltip-id="table-tooltip"
                                  data-tooltip-content="기본 규칙이 설정되지 않았습니다."
                                >
                                  !
                                </div>
                              </td>
                              <td className="text-center">
                                <span className="ox_circle x">X</span>
                              </td>
                              <td className="text-center">
                                <span className="ox_circle o">O</span>
                              </td>
                              <td className="text-center">
                                {item % 2 === 0 ? (
                                  <span className="pill_status h-30px color-3">
                                    비활성
                                  </span>
                                ) : (
                                  <span className="pill_status h-30px color-4">
                                    활성
                                  </span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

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
                  </td>
                </tr>
                <tr>
                  <th>
                    조건 문항 <span className="required">*</span>
                  </th>
                  <td className="py-10px">
                    <div className="d-flex flex-row align-items-center flex-wrap gap-8px maxh-68px scroller">
                      {Array.from({ length: 20 }).map((_, i) => (
                        <>
                          <div className="q_item">1: 매우 조용함</div>
                          <div className="q_item">2: 조금 조용함</div>
                          <div className="q_item">3: 적절함</div>
                          <div className="q_item">4: 조금 시끄러움</div>
                          <div className="q_item">5: 매우 시끄러움</div>
                        </>
                      ))}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="d-flex align-items-center justify-content-end">
            <button className="btn btn-success color-2 h-30px btn_md ms-5px">
              기준 질문 선택
            </button>
            <button className="btn btn-primary h-30px btn_md ms-5px">
              척도 질문 선택
            </button>
          </div>

          <div className="table_scroll mt-20px">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>선택된 기준 질문</th>
                  <td className="p-5px">
                    <input type="text" className="form-control" disabled />
                  </td>
                </tr>
                <tr>
                  <th>선택된 척도 질문</th>
                  <td className="p-5px">
                    <input type="text" className="form-control" disabled />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-3 btn_sm w-60px h-30px">
            저장
          </button>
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
            b_title={'청취기록 문항 관리'}
            b_text1={'청취기록 문항 관리'}
            b_text2={'질문관리'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-15px">청취기록 문항 관리</h3>

              <Tabs
                className="my_tabs mb-20px"
                activeKey={key}
                onSelect={(k) => setKey(k)}
              >
                <Tab eventKey="tab1" title="질문 관리"></Tab>
                <Tab eventKey="tab2" title="분기 규칙"></Tab>
                <Tab eventKey="tab3" title="적립금 관리"></Tab>
                <Tab eventKey="tab4" title="월간 리포트 설정"></Tab>
              </Tabs>

              {key == 'tab1' && (
                <>
                  <div className="filter_wrap lbl_120">
                    <div className="flex-end-between">
                      <div className="row w-100">
                        <div className="col-md-3 col-12">
                          <div className="frm_row">
                            <label htmlFor="" className="form-label frm_label">
                              검색어
                            </label>
                            <input
                              type="text"
                              className="form-control w-200px"
                              placeholder="내용/코드"
                            />
                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="ck1"
                              />
                              <label
                                className="form-check-label text-nowrap"
                                htmlFor="ck1"
                              >
                                시작 질문만 보기
                              </label>
                            </div>
                            <div className="form-check ps-15px">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="ck2"
                              />
                              <label
                                className="form-check-label text-nowrap"
                                htmlFor="ck2"
                              >
                                복수 응답만 보기
                              </label>
                            </div>
                            <div className="form-check ps-15px">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="ck3"
                              />
                              <label
                                className="form-check-label text-nowrap"
                                htmlFor="ck3"
                              >
                                비활성화 질문 보기
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center justify-content-between">
                        <button className="btn btn-success color-2 w-80px btn_sm ms-20px">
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
                    </div>
                  </div>
                  <TabContent>
                    <div className="card mycard">
                      <div className="card-body">
                        <h3 className="card_heading mb-20px">질문 목록</h3>
                        <div className="table_scroll mb-20px">
                          <table className="table table-bordered my_table">
                            <colgroup>
                              <col style={{ width: '120px' }} />
                              <col />
                              <col style={{ width: '160px' }} />
                              <col style={{ width: '160px' }} />
                              <col style={{ width: '160px' }} />
                              <col style={{ width: '200px' }} />
                            </colgroup>
                            <thead>
                              <tr>
                                <th>코드</th>
                                <th>내용</th>
                                <th>시작질문 여부</th>
                                <th>복수응답 여부</th>
                                <th>상태</th>
                                <th></th>
                              </tr>
                            </thead>
                            <tbody>
                              {[0, 1, 2, 3].map((item) => (
                                <tr className={item == 0 ? 'grey' : ''}>
                                  <td className="text-center">Q{item + 1}</td>
                                  <td>지금 보청기를 착용 중 이신가요?</td>
                                  <td className="text-center">
                                    <span className="ox_circle x">X</span>
                                  </td>
                                  <td className="text-center">
                                    <span className="ox_circle o">O</span>
                                  </td>
                                  <td className="text-center">
                                    {item % 2 === 0 ? (
                                      <span className="pill_status h-30px color-3">
                                        비활성
                                      </span>
                                    ) : (
                                      <span className="pill_status h-30px color-4">
                                        활성
                                      </span>
                                    )}
                                  </td>
                                  <td className="text-center">
                                    <div className="flex-center-center gap-8px">
                                      <button
                                        className="btn btn-light color-2 w-54px btn_xs"
                                        onClick={() => {
                                          handleShowModal1();
                                        }}
                                      >
                                        수정
                                      </button>
                                      {item % 2 === 0 ? (
                                        <button className="btn btn-primary color-3 btn_xs">
                                          활성화
                                        </button>
                                      ) : (
                                        <button className="btn btn-dark btn_xs">
                                          비활성화
                                        </button>
                                      )}
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="row mt-20px">
                          <div className="col-4"></div>
                          <div className="col-4">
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
                          <div className="col-4 d-flex align-items-center justify-content-end">
                            <button
                              className="btn btn-light color-3 h-30px w-90px btn_md ms-5px"
                              onClick={() => {
                                handleShowModal2();
                              }}
                            >
                              + 질문 추가
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="card mycard mt-20px">
                      <div className="card-body">
                        <h3 className="card_heading mb-20px">질문 문항</h3>
                        <div className="q_grey_wrap mb-20px">
                          <span className="q_bold">질문</span>
                          <p>
                            주변이 얼마나 시끄럽나요? (1-5, 1: 매우 조용함, 5:
                            매우 시끄러움)
                          </p>
                        </div>
                        <div className="table_scroll mb-20px">
                          <table className="table table-bordered my_table">
                            <colgroup>
                              <col />
                              <col style={{ width: '160px' }} />
                              <col style={{ width: '160px' }} />
                              <col style={{ width: '200px' }} />
                            </colgroup>
                            <thead>
                              <tr>
                                <th>내용</th>
                                <th>척도</th>
                                <th>상태</th>
                                <th></th>
                              </tr>
                            </thead>
                            <tbody>
                              {[0, 1, 2, 3].map((item) => (
                                <tr>
                                  <td>집안</td>
                                  <td className="text-center">0</td>
                                  <td className="text-center">
                                    {item % 2 === 0 ? (
                                      <span className="pill_status h-30px color-3">
                                        비활성
                                      </span>
                                    ) : (
                                      <span className="pill_status h-30px color-4">
                                        활성
                                      </span>
                                    )}
                                  </td>
                                  <td className="text-center">
                                    <div className="flex-center-center gap-8px">
                                      <button className="btn btn-light color-2 w-54px btn_xs">
                                        수정
                                      </button>
                                      {item % 2 === 0 ? (
                                        <button className="btn btn-primary color-3 btn_xs">
                                          활성화
                                        </button>
                                      ) : (
                                        <button className="btn btn-dark btn_xs">
                                          비활성화
                                        </button>
                                      )}
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="row mt-20px">
                          <div className="col-4"></div>
                          <div className="col-4"></div>
                          <div className="col-4 d-flex align-items-center justify-content-end">
                            <button
                              className="btn btn-light color-3 h-30px w-90px btn_md ms-5px"
                              onClick={() => {
                                handleShowModal3();
                              }}
                            >
                              + 문항 추가
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabContent>
                </>
              )}
              {key == 'tab2' && (
                <>
                  <div className="filter_wrap lbl_120">
                    <div className="flex-end-between">
                      <div className="row w-100">
                        <div className="col-md-3 col-12">
                          <div className="frm_row">
                            <label htmlFor="" className="form-label frm_label">
                              검색어
                            </label>
                            <input
                              type="text"
                              className="form-control w-200px"
                              placeholder="내용/코드"
                            />
                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="ck1"
                              />
                              <label
                                className="form-check-label text-nowrap"
                                htmlFor="ck1"
                              >
                                시작 질문만 보기
                              </label>
                            </div>
                            <div className="form-check ps-15px">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="ck2"
                              />
                              <label
                                className="form-check-label text-nowrap"
                                htmlFor="ck2"
                              >
                                복수 응답만 보기
                              </label>
                            </div>
                            <div className="form-check ps-15px">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="ck3"
                              />
                              <label
                                className="form-check-label text-nowrap"
                                htmlFor="ck3"
                              >
                                비활성화 질문 보기
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center justify-content-between">
                        <button className="btn btn-success color-2 w-80px btn_sm ms-20px">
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
                    </div>
                  </div>
                  <TabContent>
                    <div className="card mycard">
                      <div className="card-body">
                        <h3 className="card_heading mb-20px">질문 목록</h3>
                        <div className="table_scroll mb-20px">
                          <table className="table table-bordered my_table">
                            <colgroup>
                              <col style={{ width: '120px' }} />
                              <col />
                              <col style={{ width: '160px' }} />
                              <col style={{ width: '160px' }} />
                              <col style={{ width: '160px' }} />
                              <col style={{ width: '200px' }} />
                            </colgroup>
                            <thead>
                              <tr>
                                <th>코드</th>
                                <th>내용</th>
                                <th>시작질문 여부</th>
                                <th>복수응답 여부</th>
                                <th>상태</th>
                                <th></th>
                              </tr>
                            </thead>
                            <tbody>
                              {[0, 1, 2, 3].map((item) => (
                                <tr className={item == 0 ? 'grey' : ''}>
                                  <td className="text-center">Q{item + 1}</td>
                                  <td>
                                    지금 보청기를 착용 중 이신가요?
                                    <div
                                      className="guide_tooltip_icon inline-flex ms-8px"
                                      data-tooltip-id="table-tooltip"
                                      data-tooltip-content="기본 규칙이 설정되지 않았습니다."
                                    >
                                      !
                                    </div>
                                  </td>
                                  <td className="text-center">
                                    <span className="ox_circle x">X</span>
                                  </td>
                                  <td className="text-center">
                                    <span className="ox_circle o">O</span>
                                  </td>
                                  <td className="text-center">
                                    {item % 2 === 0 ? (
                                      <span className="pill_status h-30px color-3">
                                        비활성
                                      </span>
                                    ) : (
                                      <span className="pill_status h-30px color-4">
                                        활성
                                      </span>
                                    )}
                                  </td>
                                  <td className="text-center">
                                    <div className="flex-center-center gap-8px">
                                      <button className="btn btn-light color-2 w-54px btn_xs">
                                        수정
                                      </button>
                                      {item % 2 === 0 ? (
                                        <button className="btn btn-primary color-3 btn_xs">
                                          활성화
                                        </button>
                                      ) : (
                                        <button className="btn btn-dark btn_xs">
                                          비활성화
                                        </button>
                                      )}
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="row mt-20px">
                          <div className="col-4"></div>
                          <div className="col-4">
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
                          <div className="col-4 d-flex align-items-center justify-content-end">
                            <button className="btn btn-light color-3 h-30px w-90px btn_md ms-5px">
                              + 질문 추가
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="card mycard mt-20px">
                      <div className="card-body">
                        <h3 className="card_heading mb-20px">분기 규칙</h3>
                        <div className="q_grey_wrap mb-20px">
                          <span className="q_bold">질문</span>
                          <p>
                            주변이 얼마나 시끄럽나요? (1-5, 1: 매우 조용함, 5:
                            매우 시끄러움)
                          </p>
                        </div>
                        <div className="table_scroll mb-20px">
                          <table className="table table-bordered my_table">
                            <colgroup>
                              <col style={{ width: '120px' }} />
                              <col />
                              <col style={{ width: '160px' }} />
                              <col style={{ width: '160px' }} />
                              <col style={{ width: '160px' }} />
                              <col style={{ width: '200px' }} />
                            </colgroup>
                            <thead>
                              <tr>
                                <th>기본 규칙</th>
                                <th>조건 문항</th>
                                <th>조건 타입</th>
                                <th>우선 순위</th>
                                <th>이동할 질문</th>
                                <th></th>
                              </tr>
                            </thead>
                            <tbody>
                              {[0, 1, 2, 3].map((item) => (
                                <tr>
                                  <td className="text-center">
                                    {item % 2 === 0 ? (
                                      <span className="pill_status h-30px color-4">
                                        기본
                                      </span>
                                    ) : (
                                      <span className="pill_status h-30px color-1">
                                        조건부
                                      </span>
                                    )}
                                  </td>
                                  <td>
                                    <div className="d-flex flex-row align-items-center flex-wrap gap-8px">
                                      <div className="q_item">
                                        1: 매우 조용함
                                      </div>
                                      <div className="q_item">
                                        2: 조금 조용함
                                      </div>
                                      <div className="q_item">3: 적절함</div>
                                      <div className="q_item">
                                        4: 조금 시끄러움
                                      </div>
                                      <div className="q_item">
                                        5: 매우 시끄러움
                                      </div>
                                    </div>
                                  </td>
                                  <td className="text-center">
                                    {item === 0 ? (
                                      '-'
                                    ) : item % 2 === 0 ? (
                                      <span className="pill_status h-30px color-7">
                                        전부선택
                                      </span>
                                    ) : (
                                      <span className="pill_status h-30px color-6">
                                        일부선택
                                      </span>
                                    )}
                                  </td>
                                  <td className="text-center">
                                    {item % 2 === 0 ? '-' : '1'}
                                  </td>
                                  <td className="text-center">→ Q{item + 1}</td>
                                  <td className="text-center">
                                    <div className="flex-center-center gap-8px">
                                      <button className="btn btn-light color-2 w-54px btn_xs">
                                        수정
                                      </button>
                                      <button className="btn btn-danger w-54px btn_xs">
                                        삭제
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="row mt-20px">
                          <div className="col-4"></div>
                          <div className="col-4"></div>
                          <div className="col-4 d-flex align-items-center justify-content-end">
                            <button
                              className="btn btn-light color-3 h-30px w-90px btn_md ms-5px"
                              onClick={() => {
                                handleShowModal4();
                              }}
                            >
                              + 규칙 추가
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabContent>
                </>
              )}
              {key == 'tab3' && (
                <>
                  <TabContent>
                    <div className="card mycard">
                      <div className="card-body">
                        <h3 className="card_heading mb-20px">
                          적립금 관리 목록
                        </h3>
                        <div className="table_scroll mb-20px">
                          <table className="table table-bordered my_table">
                            <colgroup>
                              <col style={{ width: '25%' }} />
                              <col style={{ width: '25%' }} />
                              <col style={{ width: '25%' }} />
                              <col style={{ width: '25%' }} />
                            </colgroup>
                            <thead>
                              <tr>
                                <th>항목</th>
                                <th>내용</th>
                                <th>항목</th>
                                <th>내용</th>
                              </tr>
                            </thead>
                            <tbody>
                              {[0, 1, 2, 3].map((item) => (
                                <tr>
                                  <td>청취기록 기록 완료 1회 당 적립</td>
                                  <td>
                                    <div className="d-flex flex-row align-items-center gap-8px">
                                      <input
                                        type="text"
                                        className="form-control text-end"
                                      />
                                      P
                                    </div>
                                  </td>
                                  <td>누적 100회 기록 달성 적립</td>
                                  <td>
                                    <div className="d-flex flex-row align-items-center gap-8px">
                                      <input
                                        type="text"
                                        className="form-control text-end"
                                      />
                                      P
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="row mt-20px">
                          <div className="col-4"></div>
                          <div className="col-4"></div>
                          <div className="col-4 d-flex align-items-center justify-content-end">
                            <button className="btn btn-primary color-3 h-40px w-90px btn_md ms-5px">
                              저장
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabContent>
                </>
              )}
              {key == 'tab4' && (
                <>
                  <TabContent>
                    <div className="card mycard">
                      <div className="card-body">
                        <h3 className="card_heading mb-20px">
                          월간 리포트 설정 목록
                        </h3>
                        <div className="table_scroll">
                          <table className="table table-bordered my_table">
                            <colgroup>
                              <col style={{ width: '25%' }} />
                              <col style={{ width: '25%' }} />
                              <col style={{ width: '25%' }} />
                              <col style={{ width: '12.5%' }} />
                              <col style={{ width: '12.5%' }} />
                            </colgroup>
                            <thead>
                              <tr>
                                <th>항목</th>
                                <th>기준 질문</th>
                                <th>척도 질문</th>
                                <th>타입</th>
                                <th></th>
                              </tr>
                            </thead>
                            <tbody>
                              {[0, 1, 2, 3].map((item) => (
                                <tr>
                                  <td>환경별 만족도</td>
                                  <td>
                                    <input
                                      type="text"
                                      className="form-control"
                                      disabled
                                    />
                                  </td>
                                  <td>
                                    <input
                                      type="text"
                                      className="form-control"
                                      disabled
                                    />
                                  </td>
                                  <td className="text-center">
                                    {item % 2 === 0 ? (
                                      <span className="pill_status h-30px color-3">
                                        순위
                                      </span>
                                    ) : (
                                      <span className="pill_status h-30px color-4">
                                        평균
                                      </span>
                                    )}
                                  </td>
                                  <td className="text-center">
                                    <button
                                      className="btn btn-light color-2 w-54px btn_xs m-auto"
                                      onClick={() => {
                                        handleShowModal5();
                                      }}
                                    >
                                      수정
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </TabContent>
                </>
              )}
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
