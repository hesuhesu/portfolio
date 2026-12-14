import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { CircularProgressbar } from 'react-circular-progressbar';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';
import 'react-circular-progressbar/dist/styles.css';
import { CircleProgressGradient } from './common/CircleProgressGradient';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';

export const BillManagePublish = () => {
  const [show, setShow] = useState(true);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [show2, setShow2] = useState(false);
  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true);

  const idCSS = 'hello';
  const percentage = 66;
  return (
    <>
      <Modal
        className="my_modal"
        size="md"
        show={show2}
        onHide={handleClose2}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>재고 관리</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="filter_wrap filter_modal mh-unset">
            <div className="row">
              <div className="col-12">
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    검색어
                  </label>
                  <input
                    type="text"
                    className="form-control w-100 "
                    placeholder={'고객명/고객번호'}
                  />
                  <button className="btn btn-success color-2 btn_sm w-80px ms-5px">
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
            </div>
          </div>
          <div className="divider_modal" />
          <div className="table_stats">
            검색 결과 <span>18</span>건
          </div>
          <div className="table_scroll">
            <table className="table table-bordered my_table mw-unset">
              <colgroup>
                <col style={{ width: '70px' }} />
                <col style={{ width: '140px' }} />
                <col style={{ width: '119px' }} />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>고객번호</th>
                  <th>고객명</th>
                  <th>휴대폰 번호</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                  <tr>
                    <td>{item + 1}</td>
                    <td className="text-center">A0021</td>
                    <td className="text-center">강지라</td>
                    <td className="text-center">010-1234-5678</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pagination-container mt-15px">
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
                  src={process.env.PUBLIC_URL + '/assets/icons/pg_next.png'}
                  alt="Next Page"
                  className=""
                />
              </li>
              <li className="pg_nav">
                <img
                  src={process.env.PUBLIC_URL + '/assets/icons/pg_last.png'}
                  alt="Last Page"
                  className=""
                />
              </li>
            </ul>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-success color-2 btn_sm w-60px">
            선택
          </button>
        </Modal.Footer>
      </Modal>

      <Modal
        className="my_modal"
        size="lg"
        show={show}
        onHide={handleClose}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>기본정보 등록</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_heading mb-15px">기본정보</div>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail">
              <colgroup>
                <col style={{ width: '200px' }} />
                <col style={{ width: '30.89%' }} />
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>이름</th>
                  <td className="px-5px">
                    <div className="d-flex align-items-center justify-content-between">
                      <input
                        type="text"
                        className="form-control w-100"
                        disabled
                      />
                      <button className="btn btn-success color-2 w-117px btn_sm ms-5px">
                        <img
                          src={
                            process.env.PUBLIC_URL +
                            '/assets/icons/icon_search.svg'
                          }
                          alt=""
                        />
                        고객 검색
                      </button>
                    </div>
                  </td>
                  <th>생년월일</th>
                  <td>1990.10.02</td>
                </tr>
                <tr>
                  <th>구매날짜</th>
                  <td>2024.10.15</td>
                  <th>센터명</th>
                  <td>하나히어링 강남점</td>
                </tr>
                <tr>
                  <th>수금자 여부</th>
                  <td>Y</td>
                  <th>위임/본인</th>
                  <td className="px-5px">
                    <select className="form-select">
                      <option>선택</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <th>제품</th>
                  <td className="px-5px">
                    <select className="form-select">
                      <option>선택</option>
                    </select>
                  </td>
                  <td colSpan={2} className="px-5px">
                    결제한 상품만 노출됩니다
                  </td>
                </tr>
                <tr>
                  <th>금액</th>
                  <td className="px-5px">
                    <input type="text" className="form-control" />
                  </td>
                  <th>본인부담금</th>
                  <td className="px-5px">
                    <input type="text" className="form-control" />
                  </td>
                </tr>
                <tr>
                  <th>위임액</th>
                  <td className="px-5px">
                    <input type="text" className="form-control disabled" />
                  </td>
                  <th>처방전</th>
                  <td className="px-5px">
                    <select className="form-select">
                      <option>선택</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <th>검수확인서</th>
                  <td className="px-5px">
                    <select className="form-select">
                      <option>선택</option>
                    </select>
                  </td>
                  <th>청구일</th>
                  <td className="px-5px">
                    <input type="text" className="form-control disabled" />
                  </td>
                </tr>
                <tr>
                  <th>신분증보유</th>
                  <td className="px-5px">
                    <input type="text" className="form-control disabled" />
                  </td>
                  <th>위임액 입금확인</th>
                  <td className="px-5px">
                    <input type="text" className="form-control disabled" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-primary color-3 btn_sm w-60px">
            저장
          </button>
          <button className="btn btn-light color-4 btn_sm w-60px ms-5px">
            취소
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
                <div className="row">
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
                  <div className="col-md-4 col-12">
                    <div className="frm_row d-flex justify-content-end">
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
                            <td className="text-center">
                              <input
                                type="text"
                                className="form-control px-5px"
                                value={'미확인'}
                                onFocus={handleShow2}
                              />
                            </td>
                            <td className="text-center">1932.06.01</td>
                            <td className="text-center">Y</td>
                            <td className="text-center">위임</td>
                            <td>하이2000</td>
                            <td className="text-end">1,100,000</td>
                            <td className="text-end">1,100,000</td>
                            <td className="text-end">990,000</td>

                            <td className="text-center">센터</td>
                            <td className="text-center">센터</td>
                            <td className="text-center">2024.10.04</td>
                            <td className="text-center"></td>
                            <td className="text-center"></td>
                            <td className="text-center be-aaa"></td>

                            <td className="text-center">2024.12.12</td>
                            <td className="text-center">확인</td>
                            <td className="text-center">2024.12.12</td>
                            <td className="text-center">확인</td>
                            <td className="text-center">2024.12.12</td>
                            <td className="text-center">확인</td>
                            <td className="text-center">2024.12.12</td>
                            <td className="text-center">확인</td>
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
                      <button
                        className="btn btn-primary color-2 w-100px btn_md"
                        onClick={handleShow}
                      >
                        등록
                      </button>
                      <button className="btn btn-light color-2 w-90px btn_md ms-5px">
                        수정
                      </button>
                      <button className="btn btn-danger w-90px btn_md ms-5px">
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
