import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { FooterPublish } from './common/FooterPublish';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';
import { useState } from 'react';

export const SalesChartPublish2 = () => {
  const [activeTab, setActiveTab] = useState('col-tab');

  return (
    <>
      <div className="page_wrapper">
        <div className="menu_container">
          {/* <div className="menu_logo_container"></div> */}
          <div className="menu_logo_container type2"></div>
          <MenuPublish2 />
        </div>
        <div className="content_container">
          <HeaderPublish
            breadcrumb={true}
            b_title={'매출입 통계'}
            b_text1={'매출입 통계'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">매출입 통계</h3>

              <div className="filter_wrap lbl_120">
                <div className="d-flex align-items-center justify-content-between">
                  <div className="row w-100">
                    <div className="col-md-3 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          가맹점
                        </label>
                        <select className="form-select w-200px">
                          <option>000가맹점</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-5 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          기간
                        </label>
                        <RangeDatepicker
                          className={'w-135px'}
                          classNameEnd={'w-135px'}
                          showButtons={false}
                        />
                      </div>
                    </div>
                  </div>
                  <button className="btn btn-success color-2 w-80px btn_sm ms-20px">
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

              <Tabs
                defaultActiveKey="가맹점 매출입 현황"
                className="my_tabs mb-20px"
              >
                <Tab eventKey="가맹점 매출입 현황" title="가맹점 매출입 현황">
                  <div className="tab-content">
                    <div className="card mycard">
                      <div className="card-body">
                        <div className="d-flex align-items-start justify-content-between">
                          <h3 className="card_heading mb-20px">
                            가맹점 매출입 현황
                          </h3>
                          <div
                            class="btn-group my_align_btns"
                            role="group"
                            aria-label="Basic outlined"
                          >
                            <button
                              type="button"
                              className={`btn ${activeTab === 'col-tab' ? 'active' : ''}`}
                              onClick={() => setActiveTab('col-tab')}
                            >
                              <span className="align_btn_col"></span>
                            </button>
                            <button
                              type="button"
                              className={`btn ${activeTab === 'row-tab' ? 'active' : ''}`}
                              onClick={() => setActiveTab('row-tab')}
                            >
                              <span className="align_btn_row"></span>
                            </button>
                          </div>
                        </div>
                        {/* 탭 컨텐츠 */}
                        <div className="tab-content">
                          {activeTab === 'col-tab' && (
                            <div>
                              <div className="table_stats">
                                검색 결과 <span>18</span>건
                              </div>
                              <div className="table_scroll mb-25px">
                                <table className="table table-bordered my_table">
                                  <colgroup>
                                    <col style={{ width: '240px' }} />
                                    <col style={{ width: '200px' }} />
                                    <col />
                                    <col style={{ width: '380px' }} />
                                    <col style={{ width: '380px' }} />
                                  </colgroup>
                                  <thead>
                                    <tr>
                                      <th>일자</th>
                                      <th>구분</th>
                                      <th>상세</th>
                                      <th>내용</th>
                                      <th>금액</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(
                                      (item) => (
                                        <tr>
                                          <td className="text-center">
                                            2023.12.09
                                          </td>
                                          <td className="text-center">
                                            {item % 2 == 0 ? (
                                              <span className="pill_status h-30px color-4">
                                                매출
                                              </span>
                                            ) : (
                                              <span className="pill_status h-30px color-1">
                                                매입
                                              </span>
                                            )}
                                          </td>
                                          <td>판매</td>
                                          <td>Starkey 3 Series 110</td>
                                          <td className="text-end">60,000</td>
                                        </tr>
                                      ),
                                    )}
                                    <tr className="sum">
                                      <td
                                        colSpan={2}
                                        className="text-center f-bold"
                                      >
                                        매출 합계
                                      </td>
                                      <td className="text-end f-bold">
                                        1,050,000
                                      </td>
                                      <td className="text-center f-bold">
                                        매입 합계
                                      </td>
                                      <td className="text-end f-bold">
                                        1,000,000
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
                              <div className="row mt-25px">
                                <div className="col-2">
                                  <button className="btn btn-light w-90px btn_md">
                                    목록
                                  </button>
                                </div>
                                <div className="col-8">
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
                          )}
                          {activeTab === 'row-tab' && (
                            <div className="row">
                              <div className="col-6">
                                <div className="table_stats">
                                  검색 결과 <span>18</span>건
                                </div>
                                <div className="table_scroll mb-25px">
                                  <table className="table table-bordered my_table align-row-table">
                                    <colgroup>
                                      <col style={{ width: '140px' }} />
                                      <col style={{ width: '80px' }} />
                                      <col style={{ width: '150px' }} />
                                      <col />
                                      <col style={{ width: '180px' }} />
                                    </colgroup>
                                    <thead>
                                      <tr>
                                        <th>일자</th>
                                        <th>구분</th>
                                        <th>상세</th>
                                        <th>내용</th>
                                        <th>금액</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(
                                        (item) => (
                                          <tr>
                                            <td className="text-center">
                                              2023.12.09
                                            </td>
                                            <td className="text-center">
                                              <span className="pill_status h-30px color-4">
                                                매출
                                              </span>
                                            </td>
                                            <td>판매</td>
                                            <td>Starkey 3 Series 110</td>
                                            <td className="text-end">60,000</td>
                                          </tr>
                                        ),
                                      )}
                                      <tr className="sum">
                                        <td
                                          colSpan={4}
                                          className="text-center f-bold"
                                        >
                                          매출 합계
                                        </td>
                                        <td className="text-end f-bold">
                                          1,000,000
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </div>
                                <div className="row mt-25px">
                                  <div className="col-2">
                                    <button className="btn btn-light w-90px btn_md">
                                      목록
                                    </button>
                                  </div>
                                  <div className="col-8">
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

                              <div className="col-6">
                                <div className="table_stats">
                                  검색 결과 <span>18</span>건
                                </div>
                                <div className="table_scroll mb-25px">
                                  <table className="table table-bordered my_table align-row-table">
                                    <colgroup>
                                      <col style={{ width: '140px' }} />
                                      <col style={{ width: '80px' }} />
                                      <col style={{ width: '150px' }} />
                                      <col />
                                      <col style={{ width: '180px' }} />
                                    </colgroup>
                                    <thead>
                                      <tr>
                                        <th>일자</th>
                                        <th>구분</th>
                                        <th>상세</th>
                                        <th>내용</th>
                                        <th>금액</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(
                                        (item) => (
                                          <tr>
                                            <td className="text-center">
                                              2023.12.09
                                            </td>
                                            <td className="text-center">
                                              <span className="pill_status h-30px color-1">
                                                매입
                                              </span>
                                            </td>
                                            <td>판매</td>
                                            <td>Starkey 3 Series 110</td>
                                            <td className="text-end">60,000</td>
                                          </tr>
                                        ),
                                      )}
                                      <tr className="sum sum_mint">
                                        <td
                                          colSpan={4}
                                          className="text-center f-bold"
                                        >
                                          매입 합계
                                        </td>
                                        <td className="text-end f-bold">
                                          1,000,000
                                        </td>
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
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Tab>
                <Tab eventKey="상품 마진율" title="상품 마진율">
                  <div className="tab-content"></div>
                </Tab>
                <Tab eventKey="가맹점 별 손익" title="가맹점 별 손익 ">
                  <div className="tab-content"></div>
                </Tab>
              </Tabs>
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
