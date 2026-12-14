import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';

export const SalesStatusPublish2 = () => {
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
            b_title={'매출입관리'}
            b_text1={'매출입관리'}
            b_text2={'매출입 현황'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">매출입 현황</h3>

              <div className="filter_wrap">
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
                  <div className="col-md-5 col-12"></div>
                  <div className="col-md-2 col-12">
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
                  <h3 className="card_heading mb-20px">매출입현황 목록</h3>
                  <div className="table_stats">
                    검색 결과 <span>18</span>건
                  </div>

                  <div className="table_scroll mb-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '250px' }} />
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '300px' }} />
                        <col />
                        <col style={{ width: '250px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>일자</th>
                          <th>구분</th>
                          <th>상세</th>
                          <th>내용</th>
                          <th>금액(원)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                          <tr>
                            <td className="text-center">2023.09.01</td>
                            <td className="text-center">
                              <span className="pill_status color-4">매출</span>
                            </td>
                            <td>판매</td>
                            <td>Starkey 3 Series 110</td>
                            <td className="text-end">60,000</td>
                          </tr>
                        ))}
                        <tr className="sum">
                          <td colSpan={2} className="f-medium text-center">
                            매출 합계
                          </td>
                          <td className="text-end">1,050,000</td>
                          <td className="f-medium text-center">매입 합계</td>
                          <td className="text-end">100,00,000</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="row">
                    <div className="col-12">
                      <button className="btn btn-light color-3 btn_md w-90px">
                        목록
                      </button>
                    </div>
                    {/* <div className="col-12">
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
                    </div> */}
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
