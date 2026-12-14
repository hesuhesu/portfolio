import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';

export const RepairManagePublish = () => {
  return (
    <>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          {/* <div className="menu_logo_container type2"></div> */}
          <MenuPublish2 />
        </div>
        <div className="content_container">
          <HeaderPublish location={false} breadcrumb={false} />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">수리관리</h3>

              <div className="filter_wrap lbl_120">
                <div className="d-flex align-items-center justify-content-between">
                  <div className="row w-100">
                    <div className="col-md-3 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          구분
                        </label>
                        <select className="form-select w-200px">
                          <option>전체</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-5 col-12 px-0">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          수리 기간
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
                          검색어
                        </label>
                        <input
                          type="text"
                          className="form-control w-200px"
                          placeholder="상품명/제조사/상품명"
                        />
                      </div>
                    </div>
                  </div>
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

              <div className="card mycard">
                <div className="card-body">
                  <div className="table_stats">
                    검색 결과 <span>18</span>건
                  </div>
                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '80px' }} />
                        <col style={{ width: '200px' }} />
                        <col />
                        <col style={{ width: '250px' }} />
                        <col style={{ width: '250px' }} />
                        <col style={{ width: '250px' }} />
                        <col style={{ width: '250px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>수리접수일자</th>
                          <th>상품명</th>
                          <th>고객명</th>
                          <th>상태</th>
                          <th>결재 금액(원)</th>
                          <th>후입금 결제</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                          <tr className={item == 0 ? 'grey' : ''}>
                            <td className="text-center">{item + 1}</td>
                            <td className="text-center">2024.10.14</td>
                            <td>Starkey 3 Series 110</td>
                            <td className="text-center">김청아</td>
                            <td className="text-center">
                              {item < 4 && (
                                <span className="pill_status color-1">
                                  수리접수
                                </span>
                              )}
                              {item >= 4 && (
                                <span className="pill_status color-2">
                                  수리완료
                                </span>
                              )}
                            </td>
                            <td className="text-end">700,000</td>
                            <td className="text-center">
                              {item < 7 && (
                                <button className="btn btn-primary color-3 w-80px btn_sm m-auto">
                                  결제
                                </button>
                              )}
                              {item >= 7 && (
                                <span className="pill_status color-2">
                                  결재완료
                                </span>
                              )}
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
                    <div className="col-4 d-flex align-items-center justify-content-end"></div>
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
