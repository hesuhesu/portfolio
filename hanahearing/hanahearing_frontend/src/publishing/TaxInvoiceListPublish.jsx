import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';

export const TaxInvoiceListPublish = () => {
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
            location={false}
            breadcrumb={true}
            b_title={'세금계산서 발급조회'}
            b_text1={'세금계산서 발급조회'}
            b_text2={''}
            b_text3={''}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">세금계산서 발급조회</h3>

              <div className="filter_wrap lbl_120">
                <div className="d-flex align-items-center justify-content-between">
                  <div className="row w-100">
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
                    <div className="col-md-5 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          발급 기간
                        </label>
                        <RangeDatepicker
                          className={'w-135px'}
                          classNameEnd={'w-135px'}
                          showButtons={true}
                        />
                      </div>
                    </div>
                    <div className="col-md-4 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          과세/영세
                        </label>
                        <select className="form-select w-200px">
                          <option>전체</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex align-items-center justify-content-between">
                    <button className="btn btn-success color-2 w-80px btn_sm ms-20px px-0">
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
                  <h3 className="card_heading mb-20px">세금계산서 발급 목록</h3>
                  <div className="table_stats">
                    검색 결과 <span>18</span>건
                  </div>

                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '80px' }} />
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '140px' }} />
                        <col />
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '125px' }} />
                        <col style={{ width: '125px' }} />
                        <col style={{ width: '125px' }} />
                        <col style={{ width: '125px' }} />
                        <col style={{ width: '150px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>발행일자</th>
                          <th>과세</th>
                          <th>공급받는자 상호</th>
                          <th>사업자번호</th>
                          <th>대표자</th>
                          <th>공급가액(원)</th>
                          <th>세액(원)</th>
                          <th>합계</th>
                          <th>상세보기</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                          <tr className={item == 0 ? 'grey' : ''}>
                            <td className="text-center">{item + 1}</td>
                            <td className="text-center">2023-09-11</td>
                            <td className="text-center">과세</td>
                            <td>상호</td>
                            <td className="text-center">000-00-00000</td>
                            <td className="text-center">김청아</td>
                            <td className="text-end">218,000</td>
                            <td className="text-end">21,800</td>
                            <td className="text-end">239,800</td>
                            <td className="text-center">
                              <button className="btn btn-light w-68px btn_xs px-0 m-auto">
                                상세보기
                              </button>
                            </td>
                          </tr>
                        ))}
                        <tr className="sum">
                          <td
                            className="text-center f-semibold f-15"
                            colSpan={6}
                          >
                            합계
                          </td>
                          <td className="text-end">2,180,000</td>
                          <td className="text-end">218,000</td>
                          <td className="text-end">2,398,000</td>
                          <td></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="row mt-25px">
                    <div className="col-12">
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
              </div>
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
