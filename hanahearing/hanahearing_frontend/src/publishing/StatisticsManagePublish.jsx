import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import TabContent from 'react-bootstrap/TabContent';
import { useState } from 'react';
import { FooterPublish } from './common/FooterPublish';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';

export const StatisticsManagePublish = () => {
  const [key, setKey] = useState('매출입 현황');

  return (
    <>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          {/* <div className="menu_logo_container type2"></div> */}
          <MenuPublish2 />
        </div>
        <div className="content_container">
          <HeaderPublish breadcrumb={true} b_title={'통계'} b_text1={'통계'} />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">통계</h3>

              {key == '매출입 현황' && (
                <div className="filter_wrap lbl_120">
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
                          기간
                        </label>
                        <RangeDatepicker
                          className={'w-135px'}
                          classNameEnd={'w-135px'}
                          showButtons={true}
                        />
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
              )}
              {key == '제조사 마진율' && (
                <div className="filter_wrap lbl_120">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="row w-100">
                      <div className="col-md-3 col-12">
                        <div className="frm_row">
                          <label htmlFor="" className="form-label frm_label">
                            제조사
                          </label>
                          <select className="form-select w-200px">
                            <option>전체</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-3 col-12">
                        <div className="frm_row">
                          <label htmlFor="" className="form-label frm_label">
                            가맹점
                          </label>
                          <select className="form-select w-200px">
                            <option>전체</option>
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
                            showButtons={true}
                          />
                        </div>
                      </div>
                    </div>
                    <button className="btn btn-success color-2 w-80px btn_sm">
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
              )}
              {key == '가맹점 마진율' && (
                <div className="filter_wrap lbl_120">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="row w-100">
                      <div className="col-md-3 col-12">
                        <div className="frm_row">
                          <label htmlFor="" className="form-label frm_label">
                            제조사
                          </label>
                          <select className="form-select w-200px">
                            <option>전체</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-3 col-12">
                        <div className="frm_row">
                          <label htmlFor="" className="form-label frm_label">
                            가맹점
                          </label>
                          <select className="form-select w-200px">
                            <option>전체</option>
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
                            showButtons={true}
                          />
                        </div>
                      </div>
                    </div>
                    <button className="btn btn-success color-2 w-80px btn_sm">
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
              )}

              <div className="flex-start-between">
                <Tabs
                  className="my_tabs mb-20px"
                  activeKey={key}
                  onSelect={(k) => setKey(k)}
                >
                  <Tab eventKey="매출입 현황" title="매출입 현황"></Tab>
                  <Tab eventKey="제조사 마진율" title="제조사 마진율"></Tab>
                  <Tab eventKey="가맹점 마진율" title="가맹점 마진율"></Tab>
                </Tabs>
                {key == '제조사 마진율' && (
                  <div className="frm_row">
                    <label htmlFor="" className="form-label frm_label">
                      상품명
                    </label>
                    <select className="form-select w-300">
                      <option>상품명</option>
                    </select>
                  </div>
                )}
              </div>
              {key == '매출입 현황' && (
                <TabContent eventKey="매출입 현황">
                  <div className="card mycard">
                    <div className="card-body">
                      <h3 className="card_heading mb-20px">통계 목록</h3>
                      <div className="table_stats">
                        검색 결과 <span>18</span>건
                      </div>
                      <div className="table_scroll mb-25px">
                        <table className="table table-bordered my_table">
                          <colgroup>
                            <col style={{ width: '150px' }} />
                            <col style={{ width: '363px' }} />
                            <col style={{ width: '363px' }} />
                            <col style={{ width: '363px' }} />
                            <col />
                          </colgroup>
                          <thead>
                            <tr>
                              <th>월</th>
                              <th>센터명</th>
                              <th>매출(천원)</th>
                              <th>매입(천원)</th>
                              <th>영업이익(천원)</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                              <tr className={item == 0 ? 'grey' : ''}>
                                <td className="text-center">2023.09</td>
                                <td>하나히어링 강남점</td>
                                <td className="text-end">68,500</td>
                                <td className="text-end">70,000</td>
                                <td className="text-end">60,000</td>
                              </tr>
                            ))}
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
                </TabContent>
              )}
              {key == '제조사 마진율' && (
                <TabContent eventKey="제조사 마진율">
                  <div className="tab-content">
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
                              <col style={{ width: '200px' }} />
                              <col />
                              <col style={{ width: '200px' }} />
                              <col style={{ width: '200px' }} />
                              <col style={{ width: '200px' }} />
                              <col style={{ width: '150px' }} />
                            </colgroup>
                            <thead>
                              <tr>
                                <th>No.</th>
                                <th>가맹점</th>
                                <th>제조사</th>
                                <th>상품명</th>
                                <th>판매가(원)</th>
                                <th>원가(원)</th>
                                <th>마진(원)</th>
                                <th>마진율(%)</th>
                              </tr>
                            </thead>
                            <tbody>
                              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                                <tr className={item == 0 ? 'grey' : ''}>
                                  <td className="text-center">{item + 1}</td>
                                  <td>하나히어링 강남점</td>
                                  <td className="text-center">Starkey</td>
                                  <td>Starkey 3 Series 110</td>
                                  <td className="text-end">60,000</td>
                                  <td className="text-end">70,000</td>
                                  <td className="text-end">10,000</td>
                                  <td className="text-end">12.5</td>
                                </tr>
                              ))}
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
                </TabContent>
              )}
              {key == '가맹점 마진율' && (
                <TabContent eventKey="가맹점 마진율">
                  <div className="tab-content">
                    <div className="card mycard">
                      <div className="card-body">
                        <div className="table_stats">
                          검색 결과 <span>18</span>건
                        </div>
                        <div className="table_scroll mb-25px">
                          <table className="table table-bordered my_table">
                            <colgroup>
                              <col style={{ width: '80px' }} />
                              <col />
                              <col style={{ width: '304px' }} />
                              <col style={{ width: '304px' }} />
                              <col style={{ width: '304px' }} />
                              <col style={{ width: '304px' }} />
                            </colgroup>
                            <thead>
                              <tr>
                                <th>No.</th>
                                <th>가맹점</th>
                                <th>판매가(원)</th>
                                <th>원가(원)</th>
                                <th>마진(원)</th>
                                <th>마진율(%)</th>
                              </tr>
                            </thead>
                            <tbody>
                              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                                <tr className={item == 0 ? 'grey' : ''}>
                                  <td className="text-center">{item + 1}</td>
                                  <td>하나히어링 강남점</td>
                                  <td className="text-end">80,000</td>
                                  <td className="text-end">70,000</td>
                                  <td className="text-end">10,000</td>
                                  <td className="text-end">12.5</td>
                                </tr>
                              ))}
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
                </TabContent>
              )}
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
