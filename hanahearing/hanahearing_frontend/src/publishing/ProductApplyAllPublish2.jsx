import { useState } from 'react';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';
import Modal from 'react-bootstrap/Modal';
import { FooterPublish } from './common/FooterPublish';
import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import SingleDatepicker from '../common/component/datepicker/SingleDatepicker';

export const ProductApplyAllPublish2 = () => {
  const [showModal1, setShowModal1] = useState(false);
  const handleCloseModal1 = () => setShowModal1(false);
  const handleShowModal1 = () => setShowModal1(true);

  return (
    <>
      <Modal
        className="my_modal modal_490"
        size="md"
        show={showModal1}
        onHide={handleCloseModal1}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>일괄적용 예약</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="table_heading mb-15px color-000 f-15">예약 정보</div>
          <div className="table_scroll">
            <table className="table table-bordered my_table table_detail mw-unset">
              <colgroup>
                <col style={{ width: '120px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th>설명</th>
                  <td className="p-5px">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="설명 입력"
                    />
                  </td>
                </tr>
                <tr>
                  <th>예약 일시</th>
                  <td className="py-10px">
                    <div className="d-flex flex-row align-items-center">
                      <SingleDatepicker wrapperClassName="w-135px" />
                      <select className="form-select w-80px ms-10px">
                        <option>00시</option>
                      </select>
                      <select className="form-select w-80px ms-10px">
                        <option>00분</option>
                      </select>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-light color-4 btn_sm w-54px h-30px ms-5px">
            취소
          </button>
          <button className="btn btn-primary color-3 btn_sm w-54px h-30px ms-5px">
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
          <HeaderPublish />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">상품관리 상세</h3>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between mb-7px">
                    <h3 className="card_heading">일괄 적용</h3>
                    <div className="d-flex flex-row align-items-center gap-5px">
                      <div className="d-flex flex-row align-items-center gap-10px me-10px">
                        <input
                          type="text"
                          className="form-control text-end w-140px"
                        />
                        원
                      </div>
                      <button className="btn btn-primary h-34px w-119px btn_md">
                        지점가 일괄적용
                      </button>
                      <button className="btn btn-light color-3 h-34px w-119px btn_md">
                        지점가 일괄선택
                      </button>
                    </div>
                  </div>

                  <div className="table_scroll">
                    <table className="table table-bordered my_table table_detail mw-unset">
                      <colgroup>
                        <col style={{ width: '170px' }} />
                        <col style={{ width: '33.3%' }} />
                        <col style={{ width: '170px' }} />
                        <col style={{ width: '33.3%' }} />
                        <col style={{ width: '170px' }} />
                        <col style={{ width: '33.3%' }} />
                      </colgroup>
                      <tbody>
                        <tr>
                          <th>
                            <div className="form-check ps-0px">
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
                                H본부가
                              </label>
                            </div>
                          </th>
                          <td className="p-5px">
                            <div className="d-flex flex-row align-items-center gap-10px">
                              <input
                                type="text"
                                className="form-control text-end"
                              />
                              원
                            </div>
                          </td>
                          <th>
                            <div className="form-check ps-0px">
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
                                PH지점가
                              </label>
                            </div>
                          </th>
                          <td className="p-5px">
                            <div className="d-flex flex-row align-items-center gap-10px">
                              <input
                                type="text"
                                className="form-control text-end"
                              />
                              원
                            </div>
                          </td>
                          <th>
                            <div className="form-check ps-0px">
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
                                S지점가
                              </label>
                            </div>
                          </th>
                          <td className="p-5px">
                            <div className="d-flex flex-row align-items-center gap-10px">
                              <input
                                type="text"
                                className="form-control text-end"
                              />
                              원
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>
                            <div className="form-check ps-0px">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="ck4"
                              />
                              <label
                                className="form-check-label text-nowrap"
                                htmlFor="ck4"
                              >
                                G지점가
                              </label>
                            </div>
                          </th>
                          <td className="p-5px">
                            <div className="d-flex flex-row align-items-center gap-10px">
                              <input
                                type="text"
                                className="form-control text-end"
                              />
                              원
                            </div>
                          </td>
                          <th>
                            <div className="form-check ps-0px">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="ck5"
                              />
                              <label
                                className="form-check-label text-nowrap"
                                htmlFor="ck5"
                              >
                                메디치지점가
                              </label>
                            </div>
                          </th>
                          <td className="p-5px">
                            <div className="d-flex flex-row align-items-center gap-10px">
                              <input
                                type="text"
                                className="form-control text-end"
                              />
                              원
                            </div>
                          </td>
                          <th>
                            <div className="form-check ps-0px">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="ck6"
                              />
                              <label
                                className="form-check-label text-nowrap"
                                htmlFor="ck6"
                              >
                                SP2지점가
                              </label>
                            </div>
                          </th>
                          <td className="p-5px">
                            <div className="d-flex flex-row align-items-center gap-10px">
                              <input
                                type="text"
                                className="form-control text-end"
                              />
                              원
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>
                            <div className="form-check ps-0px">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="ck7"
                              />
                              <label
                                className="form-check-label text-nowrap"
                                htmlFor="ck7"
                              >
                                프로모션가
                              </label>
                            </div>
                          </th>
                          <td className="p-5px">
                            <div className="d-flex flex-row align-items-center gap-10px">
                              <input
                                type="text"
                                className="form-control text-end"
                              />
                              원
                            </div>
                          </td>
                          <th>
                            <div className="form-check ps-0px">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="ck8"
                              />
                              <label
                                className="form-check-label text-nowrap"
                                htmlFor="ck8"
                              >
                                프로모션 여부
                              </label>
                            </div>
                          </th>
                          <td className="p-5px">
                            <div className="d-flex flex-row align-items-center gap-15px">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="radio1"
                                />
                                <label
                                  className="form-check-label text-nowrap"
                                  htmlFor="radio1"
                                >
                                  프로모션
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="radio2"
                                />
                                <label
                                  className="form-check-label text-nowrap"
                                  htmlFor="radio2"
                                >
                                  종료
                                </label>
                              </div>
                            </div>
                          </td>
                          <th>
                            <div className="form-check ps-0px">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="ck9"
                              />
                              <label
                                className="form-check-label text-nowrap"
                                htmlFor="ck9"
                              >
                                프로모션 적용기간
                              </label>
                            </div>
                          </th>
                          <td className="p-5px">
                            <div className="frm_row mb-0">
                              <RangeDatepicker
                                className={'w-135px'}
                                classNameEnd={'w-135px'}
                                showButtons={false}
                                rangeWrapperClassName=" d-flex align-items-center range_5px w-fit"
                              />
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>
                            <div className="form-check ps-0px">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="ck10"
                              />
                              <label
                                className="form-check-label text-nowrap"
                                htmlFor="ck10"
                              >
                                G지점가
                              </label>
                            </div>
                          </th>
                          <td className="p-5px">
                            <div className="d-flex flex-row align-items-center gap-10px">
                              <input
                                type="text"
                                className="form-control text-end"
                              />
                              원
                            </div>
                          </td>
                          <th className="py-2px">
                            <div className="form-check ps-0px">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="ck11"
                              />
                              <label
                                className="form-check-label text-nowrap"
                                htmlFor="ck11"
                              >
                                제조사
                                <br />
                                프로모션 여부
                              </label>
                            </div>
                          </th>
                          <td className="p-5px">
                            <div className="d-flex flex-row align-items-center gap-15px">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="radio1"
                                />
                                <label
                                  className="form-check-label text-nowrap"
                                  htmlFor="radio3"
                                >
                                  프로모션
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="radio2"
                                />
                                <label
                                  className="form-check-label text-nowrap"
                                  htmlFor="radio4"
                                >
                                  종료
                                </label>
                              </div>
                            </div>
                          </td>
                          <th className="py-2px">
                            <div className="form-check ps-0px">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="ck12"
                              />
                              <label
                                className="form-check-label text-nowrap"
                                htmlFor="ck12"
                              >
                                제조사
                                <br />
                                프로모션 적용기간
                              </label>
                            </div>
                          </th>
                          <td className="p-5px">
                            <div className="frm_row mb-0">
                              <RangeDatepicker
                                className={'w-135px'}
                                classNameEnd={'w-135px'}
                                showButtons={false}
                                rangeWrapperClassName=" d-flex align-items-center range_5px w-fit"
                              />
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="card mycard">
                <div className="card-body">
                  <h3 className="card_heading mb-5px">대상 상품 목록</h3>

                  <div className="d-flex align-items-end justify-content-between mb-15px">
                    <div className="table_stats mb-0">
                      검색 결과 <span>18</span>건
                    </div>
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

                  <div className="table_scroll mb-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '70px' }} />
                        <col style={{ width: '70px' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '180px' }} />
                        <col style={{ width: '180px' }} />
                        <col style={{ minWidth: '200px' }} />
                        <col style={{ width: '160px' }} />
                        <col style={{ width: '160px' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '120px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id=""
                            />
                          </th>
                          <th>No.</th>
                          <th>분류</th>
                          <th>제조사</th>
                          <th>플랫폼</th>
                          <th>상품명</th>
                          <th>가격</th>
                          <th>프로모션가</th>
                          <th>프로모션</th>
                          <th>단종</th>
                          <th>삭제</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                          <tr>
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
                            <td className="text-center">ACC</td>
                            <td className="text-center">기타</td>
                            <td className="text-center">기타</td>
                            <td>보청기</td>
                            <td className="text-end">1,030,454</td>
                            <td className="text-end">
                              <span className="text-end">50,000</span>(
                              <span className="text-end t-blue">50%</span>)
                            </td>
                            <td className="text-center">
                              <span className="pill_status color-4">
                                판매중
                              </span>
                            </td>
                            <td className="text-center">
                              <span className="pill_status color-2">일반</span>
                            </td>
                            <td className="text-center">
                              <button className="btn btn-danger w-54px btn_xs m-auto">
                                삭제
                              </button>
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
                          <li className="pg_nav">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/pg_first_disabled.png'
                              }
                              alt="First Page"
                              className=""
                            />
                          </li>
                          <li className="pg_nav">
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
                    <div className="col-4 d-flex align-items-center justify-content-end flex-wrap">
                      <button className="btn btn-light color-4 w-90px btn_md ms-5px">
                        취소
                      </button>
                      <button className="btn btn-danger btn_md ms-5px">
                        선택 항목 일괄 삭제
                      </button>
                      <button
                        className="btn btn-dark w-90px btn_md ms-5px"
                        onClick={() => {
                          handleShowModal1();
                        }}
                      >
                        예약
                      </button>
                      <button className="btn btn-primary w-90px btn_md ms-5px">
                        즉시 적용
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
