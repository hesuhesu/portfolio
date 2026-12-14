import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';
import { FooterPublish } from './common/FooterPublish';
import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';

export const ProductApplyAllPublish1 = () => {
  return (
    <>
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
              <h3 className="page_title mb-20px">일괄적용</h3>

              <div className="filter_wrap lbl_120">
                <div className="flex-end-between">
                  <div className="row w-100">
                    <div className="col-md-3 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          상태
                        </label>
                        <select className="form-select w-300px">
                          <option>전체</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-3 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          생성일
                        </label>
                        <RangeDatepicker
                          className={'w-135px'}
                          classNameEnd={'w-135px'}
                          showButtons={false}
                        />
                      </div>
                    </div>
                    <div className="col-md-4 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          설명
                        </label>
                        <input
                          type="text"
                          className="form-control w-450px"
                          placeholder="입력"
                        />
                      </div>
                    </div>
                    <div className="col-md-4 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          검색어
                        </label>
                        <input
                          type="text"
                          className="form-control w-300px"
                          placeholder="내용/코드"
                        />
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

              <div className="card mycard">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between">
                    <h3 className="card_heading mb-20px">일괄 적용 목록</h3>
                  </div>
                  <div className="table_scroll mb-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '80px' }} />
                        <col />
                        <col style={{ width: '160px' }} />
                        <col style={{ width: '160px' }} />
                        <col style={{ width: '160px' }} />
                        <col style={{ width: '160px' }} />
                        <col style={{ width: '160px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>설명</th>
                          <th>대상상품</th>
                          <th>상태</th>
                          <th>생성일</th>
                          <th>수정일</th>
                          <th>삭제</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="text-center">1</td>
                          <td>전 상품 프로모션가 100원으로 일괄 조정</td>
                          <td className="text-center">전체</td>
                          <td className="text-center">
                            <span className="pill_status h-30px color-3 m-auto">
                              비활성
                            </span>
                          </td>
                          <td className="text-center">2026.05.01</td>
                          <td className="text-center">2026.05.02</td>
                          <td className="text-center">
                            <button className="btn btn-danger w-54px btn_xs m-auto">
                              삭제
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td className="text-center">2</td>
                          <td>상품 프로모션가 100원으로 일괄 조정</td>
                          <td className="text-center">전체</td>
                          <td className="text-center">
                            <span className="pill_status h-30px color-4 m-auto">
                              활성
                            </span>
                          </td>
                          <td className="text-center">2026.05.01</td>
                          <td className="text-center">2026.05.02</td>
                          <td className="text-center">
                            <button className="btn btn-danger w-54px btn_xs m-auto">
                              삭제
                            </button>
                          </td>
                        </tr>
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
                    <div className="col-4 d-flex align-items-center justify-content-end">
                      <button className="btn btn-primary color-2 w-90px btn_md">
                        등록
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
