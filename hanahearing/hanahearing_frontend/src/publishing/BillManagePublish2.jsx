import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import {
  buildStyles,
  CircularProgressbarWithChildren,
} from 'react-circular-progressbar';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';
import 'react-circular-progressbar/dist/styles.css';
import { CircleProgressGradient } from './common/CircleProgressGradient';
import { CircularProgressbar } from 'react-circular-progressbar';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';

export const BillManagePublish2 = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [show2, setShow2] = useState(false);
  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true);

  const [show3, setShow3] = useState(false);
  const handleClose3 = () => setShow3(false);
  const handleShow3 = () => setShow3(true);

  const idCSS = 'hello';
  const percentage = 66;
  return (
    <>
      <Modal
        className="modal_alert"
        show={show3}
        onHide={handleClose3}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>확인</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            className="icon_malert"
            src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_ok.svg'}
            alt=""
          />
          <p className="p_malert">삭제되었습니다.</p>
        </Modal.Body>
        <Modal.Footer className="p-0">
          <button
            className="btn btn-primary btn_malert_single btn_alert_full"
            onClick={handleClose3}
          >
            확인
          </button>
        </Modal.Footer>
      </Modal>
      <Modal
        className="modal_alert"
        show={show2}
        onHide={handleClose2}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>확인</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            className="icon_malert"
            src={process.env.PUBLIC_URL + '/assets/icons/alert_icon_x.svg'}
            alt=""
          />
          <p className="p_malert">취소되었습니다.</p>
        </Modal.Body>
        <Modal.Footer className="p-0">
          <button
            className="btn btn-primary btn_malert_single btn_alert_full"
            onClick={handleClose2}
          >
            확인
          </button>
        </Modal.Footer>
      </Modal>
      <Modal className="modal_alert" show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>경고</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            className="icon_malert"
            src={
              process.env.PUBLIC_URL + '/assets/icons/alert_icon_warning.svg'
            }
            alt=""
          />
          <p className="p_malert">삭제하시겠습니까?</p>
        </Modal.Body>
        <Modal.Footer className="alert_footer">
          <button
            className="btn btn-light btn_malert_single w-50 m-0"
            onClick={() => {
              handleClose();
              handleShow2();
            }}
          >
            취소
          </button>
          <button
            className="btn btn-primary btn_malert_single w-50 m-0"
            onClick={() => {
              handleClose();
              handleShow3();
            }}
          >
            확인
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
            breadcrumb={true}
            b_title={'청구서 관리'}
            b_text1={'청구서 관리'}
            b_text2={'청구서 관리'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">청구서 관리</h3>

              <div className="filter_wrap lbl_120">
                <div className="flex-center-between">
                  <div className="row w-100">
                    <div className="col-md-5 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          기간
                        </label>
                        <RangeDatepicker
                          className={'w-135px'}
                          classNameEnd={'w-135px'}
                          showButtons={true}
                        />
                      </div>
                    </div>
                    <div className="col-md-3 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          센터명
                        </label>
                        <select className="form-select w-200px">
                          <option>전체</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <button className="btn btn-success color-2 w-80px btn_sm">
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

              <div className="card mycard">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between">
                    <h3 className="card_heading mb-20px">청구서 목록</h3>
                  </div>
                  <div className="table_stats">
                    검색 결과 <span>18</span>건
                  </div>

                  <div className="table_scroll mb-25px">
                    <table
                      className="table table-bordered my_table"
                      style={{ width: '3160px' }}
                    >
                      <colgroup>
                        <col style={{ width: '80px' }} />
                        <col style={{ width: '80px' }} />
                        <col style={{ width: '140px' }} />
                        <col style={{ width: '110px' }} />

                        <col style={{ width: '70px' }} />
                        <col style={{ width: '70px' }} />
                        <col style={{ width: '110px' }} />
                        <col style={{ width: '80px' }} />

                        <col style={{ width: '110px' }} />
                        <col style={{ width: '70px' }} />
                        <col style={{ width: '70px' }} />
                        <col style={{ width: '189px' }} />

                        <col style={{ width: '140px' }} />
                        <col style={{ width: '140px' }} />
                        <col style={{ width: '140px' }} />
                        <col style={{ width: '140px' }} />

                        <col style={{ width: '140px' }} />
                        <col style={{ width: '130px' }} />
                        <col style={{ width: '130px' }} />
                        <col style={{ width: '118px' }} />

                        <col style={{ width: '118px' }} />
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '100px' }} />

                        <col style={{ width: '100px' }} />
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '100px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th rowSpan={2}>
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id=""
                            />
                          </th>
                          <th rowSpan={2}>No.</th>
                          <th rowSpan={2}>진행률</th>
                          <th rowSpan={2}>센터명</th>
                          <th colSpan={2}>내구연한</th>
                          <th rowSpan={2}>구매날짜</th>
                          <th rowSpan={2}>이름</th>
                          <th rowSpan={2}>생년월일</th>
                          <th rowSpan={2}>
                            수금자
                            <br />
                            여부
                          </th>
                          <th rowSpan={2}>
                            위임/
                            <br />
                            본인
                          </th>
                          <th rowSpan={2}>제품</th>
                          <th rowSpan={2}>금액(원)</th>
                          <th rowSpan={2}>본인부담금(원)</th>
                          <th rowSpan={2}>위임액(원)</th>

                          <th rowSpan={2}>처방전</th>
                          <th rowSpan={2}>검수확인서</th>
                          <th rowSpan={2}>청구일</th>
                          <th rowSpan={2}>신분증 보유</th>
                          <th rowSpan={2}>작성완료</th>
                          <th className="be-aaa" rowSpan={2}>
                            위임액
                            <br />
                            입금확인
                          </th>
                          <th colSpan={2}>1차 후기</th>
                          <th colSpan={2}>2차 후기</th>
                          <th colSpan={2}>3차 후기</th>
                          <th colSpan={2}>4차 후기</th>
                        </tr>
                        <tr>
                          <th>월</th>
                          <th>일</th>
                          <th>제출</th>
                          <th>입금</th>
                          <th>제출</th>
                          <th>입금</th>
                          <th>제출</th>
                          <th>입금</th>
                          <th>제출</th>
                          <th>입금</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                          <tr
                            className={
                              item == 0
                                ? 'grey h-54px'
                                : item == 7
                                  ? 'orange h-54px'
                                  : 'h-54px'
                            }
                          >
                            <td className="text-center">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id=""
                                checked={item == 0 ? true : false}
                              />
                            </td>
                            <td className="text-center">{item + 1}</td>
                            <td>
                              <div className="circle_progress_outer">
                                <div>{percentage}</div>
                                <CircleProgressGradient />
                                <CircularProgressbar
                                  strokeWidth={8}
                                  value={percentage}
                                  text={''}
                                  styles={{
                                    textColor: '#222',
                                    backgroundColor: '#fff',
                                    path: {
                                      stroke: `url(#${idCSS})`,
                                      height: '100%',
                                    },
                                    trail: {
                                      stroke: '#D6D6D6',
                                    },
                                  }}
                                />
                              </div>
                            </td>
                            <td className="text-center">강남점</td>
                            <td className="text-center">1</td>
                            <td className="text-center">1</td>
                            <td className="text-center">2024.10.04</td>
                            <td className="text-center px-5px">
                              <input type="text" className="form-control" />
                            </td>
                            <td className="text-center">1932.06.01</td>
                            <td className="text-center">Y</td>
                            <td className="text-center px-5px">
                              <select className="form-select px-5px">
                                <option>위임</option>
                              </select>
                            </td>
                            <td className="px-5px">
                              <select className="form-select px-5px">
                                <option>하이2000</option>
                              </select>
                            </td>
                            <td className="text-end px-5px">
                              <input
                                type="text"
                                className="form-control text-end"
                                value={'1,100,000'}
                              />
                            </td>
                            <td className="text-end px-5px">
                              <input
                                type="text"
                                className="form-control text-end"
                                value={'1,100,000'}
                              />
                            </td>
                            <td className="text-end px-5px">
                              <input
                                type="text"
                                className="form-control text-end"
                                value={'990,000'}
                              />
                            </td>
                            <td className="text-center px-5px">
                              <select className="form-select px-5px">
                                <option>센터</option>
                              </select>
                            </td>
                            <td className="text-center px-5px">
                              <select className="form-select px-5px">
                                <option>센터</option>
                              </select>
                            </td>
                            <td className="text-end px-5px">
                              <input type="text" className="form-control" />
                            </td>
                            <td className="text-end px-5px">
                              <input type="text" className="form-control" />
                            </td>
                            <td className="text-center px-5px">
                              <select className="form-select px-5px">
                                <option>완료</option>
                              </select>
                            </td>
                            <td className="text-center px-5px be-aaa">
                              <input type="text" className="form-control" />
                            </td>
                            <td className="text-center px-5px">
                              <input
                                type="text"
                                className="form-control px-5px"
                                value={'2024.12.12'}
                              />
                            </td>
                            <td className="text-center px-5px">
                              <select className="form-select px-5px">
                                <option>확인</option>
                              </select>
                            </td>
                            <td className="text-center px-5px">
                              <input
                                type="text"
                                className="form-control px-5px"
                                value={'2024.12.12'}
                              />
                            </td>
                            <td className="text-center px-5px">
                              <select className="form-select px-5px">
                                <option>미확인</option>
                              </select>
                            </td>
                            <td className="text-center px-5px">
                              <input
                                type="text"
                                className="form-control px-5px"
                                value={'2024.12.12'}
                              />
                            </td>
                            <td className="text-center px-5px">
                              <select className="form-select px-5px">
                                <option>확인</option>
                              </select>
                            </td>
                            <td className="text-center px-5px">
                              <input
                                type="text"
                                className="form-control px-5px"
                                value={'2024.12.12'}
                              />
                            </td>
                            <td className="text-center px-5px">
                              <select className="form-select px-5px">
                                <option>확인</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="row mt-25px">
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
                      <button className="btn btn-primary color-2 w-100px btn_md">
                        등록
                      </button>
                      <button className="btn btn-light color-2 w-90px btn_md ms-5px">
                        수정
                      </button>
                      <button
                        className="btn btn-danger w-90px btn_md ms-5px"
                        onClick={handleShow}
                      >
                        삭제
                      </button>
                    </div>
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
