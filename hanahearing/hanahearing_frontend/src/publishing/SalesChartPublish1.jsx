import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { FooterPublish } from './common/FooterPublish';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';
import { useState } from 'react';
import { BarChart } from './common/BarChart';
import { BarChart2 } from './common/BarChart2';
import { BarChart3 } from './common/BarChart3';
import { BarLineChartPublish } from './common/BarLineChartPublish';

export const SalesChartPublish1 = () => {
  const [isSortedDown, setIsSortedDown] = useState(true);

  const handleSortClick = () => {
    setIsSortedDown((prev) => !prev);
  };

  const [activeMainTab, setActiveMainTab] = useState('가맹점 매출입 현황');
  const [activeSubTab, setActiveSubTab] = useState('제조사별 마진율');

  const renderFilterContent = () => {
    // 메인 탭과 서브 탭 조합에 따른 필터 결정
    if (activeMainTab === '가맹점 매출입 현황') {
      return (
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
      );
    } else if (activeMainTab === '상품 마진율') {
      if (activeSubTab === '제조사별 마진율') {
        return (
          <div className="row w-100">
            <div className="col-md-3 col-12">
              <div className="frm_row">
                <label htmlFor="" className="form-label frm_label">
                  제조사
                </label>
                <select className="form-select w-200px">
                  <option>Bernafon</option>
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
        );
      } else if (activeSubTab === '가맹점별 마진율') {
        return (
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
        );
      }
    } else if (activeMainTab === '가맹점 별 손익') {
      return (
        <div className="row w-100">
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
      );
    }

    return (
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
    );
  };

  return (
    <>
      <div className="page_wrapper">
        <div className="menu_container">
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
                  {renderFilterContent()}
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
                onSelect={(key) => setActiveMainTab(key)}
              >
                <Tab eventKey="가맹점 매출입 현황" title="가맹점 매출입 현황">
                  <div className="tab-content">
                    <div className="card mycard">
                      <div className="card-body">
                        <h3 className="card_heading mb-20px">
                          가맹점 매출입 현황
                        </h3>
                        <div className="sales_chart_wrap">
                          <BarChart />
                        </div>
                        <div className="table_stats">
                          검색 결과 <span>18</span>건
                        </div>
                        <div className="table_scroll mb-25px">
                          <table className="table table-bordered my_table">
                            <colgroup>
                              <col style={{ width: '150px' }} />
                              <col style={{ width: '483px' }} />
                              <col style={{ width: '483px' }} />
                              <col style={{ width: '483px' }} />
                            </colgroup>
                            <thead>
                              <tr>
                                <th>월</th>
                                <th>매출(천원)</th>
                                <th>매입(천원)</th>
                                <th>영업손익(천원)</th>
                              </tr>
                            </thead>
                            <tbody>
                              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                                <tr className={item == 0 ? 'grey' : ''}>
                                  <td className="text-center">2023.09</td>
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
                  </div>
                </Tab>
                <Tab eventKey="상품 마진율" title="상품 마진율">
                  <div className="tab-content">
                    <div className="card mycard">
                      <div className="card-body">
                        <Tabs
                          defaultActiveKey="제조사별 마진율"
                          className="my_subtabs mb-20px"
                          onSelect={(key) => setActiveSubTab(key)}
                        >
                          <Tab
                            eventKey="제조사별 마진율"
                            title="제조사별 마진율 "
                          >
                            <div className="tab-content">
                              <h3 className="card_heading mb-20px">
                                상품 마진율
                              </h3>
                              <div className="sales_chart_wrap">
                                <BarLineChartPublish />
                              </div>
                              <div className="table_stats">
                                검색 결과 <span>18</span>건
                              </div>
                              <div className="table_scroll mb-25px">
                                <table className="table table-bordered my_table">
                                  <colgroup>
                                    <col style={{ width: '70px' }} />
                                    <col style={{ width: '259px' }} />
                                    <col style={{ width: '15.89%' }} />
                                    <col style={{ width: '15.89%' }} />
                                    <col style={{ width: '15.89%' }} />
                                    <col style={{ width: '15.89%' }} />
                                    <col style={{ width: '15.89%' }} />
                                  </colgroup>
                                  <thead>
                                    <tr>
                                      <th>NO.</th>
                                      <th>상품명</th>
                                      <th>원가(원)</th>
                                      <th>판매건수(건)</th>
                                      <th className="sorting sorting_default">
                                        판매액(원)
                                      </th>
                                      <th
                                        className={`sorting ${isSortedDown ? 'sorting_down' : 'sorting_up'}`}
                                        onClick={handleSortClick}
                                      >
                                        마진(원)
                                      </th>
                                      <th>마진율(%)</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    <tr>
                                      <td className="text-center">1</td>
                                      <td>Starkey 3 Series 1</td>
                                      <td className="text-end">100,000</td>
                                      <td className="text-end">7</td>
                                      <td className="text-end">1,000,000</td>
                                      <td className="text-end text-danger">
                                        -231,000
                                      </td>
                                      <td className="text-end">20</td>
                                    </tr>
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                                      <tr>
                                        <td className="text-center">
                                          {item + 1}
                                        </td>
                                        <td>Starkey 3 Series 110</td>
                                        <td className="text-end">100,000</td>
                                        <td className="text-end">7</td>
                                        <td className="text-end">1,000,000</td>
                                        <td className="text-end">2,000,000</td>
                                        <td className="text-end">20</td>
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
                          </Tab>
                          <Tab
                            eventKey="가맹점별 마진율"
                            title="가맹점별 마진율 "
                          >
                            <div className="tab-content">
                              <h3 className="card_heading mb-20px">
                                상품 마진율
                              </h3>
                              <div className="sales_chart_wrap">
                                <BarLineChartPublish />
                              </div>
                              <div className="table_stats">
                                검색 결과 <span>18</span>건
                              </div>
                              <div className="table_scroll mb-25px">
                                <table className="table table-bordered my_table">
                                  <colgroup>
                                    <col style={{ width: '70px' }} />
                                    <col style={{ width: '259px' }} />
                                    <col style={{ width: '15.89%' }} />
                                    <col style={{ width: '15.89%' }} />
                                    <col style={{ width: '15.89%' }} />
                                    <col style={{ width: '15.89%' }} />
                                    <col style={{ width: '15.89%' }} />
                                  </colgroup>
                                  <thead>
                                    <tr>
                                      <th>NO.</th>
                                      <th>상품명</th>
                                      <th>원가(원)</th>
                                      <th>판매건수(건)</th>
                                      <th className="sorting sorting_default">
                                        판매액(원)
                                      </th>
                                      <th
                                        className={`sorting ${isSortedDown ? 'sorting_down' : 'sorting_up'}`}
                                        onClick={handleSortClick}
                                      >
                                        마진(원)
                                      </th>
                                      <th>마진율(%)</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    <tr>
                                      <td className="text-center">1</td>
                                      <td>Starkey 3 Series 1</td>
                                      <td className="text-end">100,000</td>
                                      <td className="text-end">7</td>
                                      <td className="text-end">1,000,000</td>
                                      <td className="text-end text-danger">
                                        -231,000
                                      </td>
                                      <td className="text-end">20</td>
                                    </tr>
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                                      <tr>
                                        <td className="text-center">
                                          {item + 1}
                                        </td>
                                        <td>Starkey 3 Series 110</td>
                                        <td className="text-end">100,000</td>
                                        <td className="text-end">7</td>
                                        <td className="text-end">1,000,000</td>
                                        <td className="text-end">2,000,000</td>
                                        <td className="text-end">20</td>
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
                          </Tab>
                        </Tabs>
                      </div>
                    </div>
                  </div>
                </Tab>
                <Tab eventKey="가맹점 별 손익" title="가맹점 별 손익 ">
                  <div className="tab-content">
                    <div className="card mycard">
                      <div className="card-body">
                        <Tabs
                          defaultActiveKey="본부 - 가맹점"
                          className="my_subtabs mb-20px"
                        >
                          <Tab eventKey="본부 - 가맹점" title="본부 - 가맹점">
                            <div className="tab-content">
                              <h3 className="card_heading mb-20px">
                                가맹점 별 손익
                              </h3>
                              <div className="sales_chart_wrap">
                                <BarChart2 />
                              </div>
                              <div className="table_stats">
                                검색 결과 <span>18</span>건
                              </div>
                              <div className="table_scroll mb-25px">
                                <table className="table table-bordered my_table">
                                  <colgroup>
                                    <col style={{ width: '70px' }} />
                                    <col style={{ width: '259px' }} />
                                    <col style={{ width: '19.86%' }} />
                                    <col style={{ width: '19.86%' }} />
                                    <col style={{ width: '19.86%' }} />
                                    <col style={{ width: '19.86%' }} />
                                  </colgroup>
                                  <thead>
                                    <tr>
                                      <th>NO.</th>
                                      <th>가맹점</th>
                                      <th>매출(천원)</th>
                                      <th>매입(천원)</th>
                                      <th
                                        className={`sorting ${isSortedDown ? 'sorting_down' : 'sorting_up'}`}
                                        onClick={handleSortClick}
                                      >
                                        손익(천원)
                                      </th>
                                      <th>손익율</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    <tr>
                                      <td className="text-center">1</td>
                                      <td>ㄱㄱ센터</td>
                                      <td className="text-end">68,500</td>
                                      <td className="text-end">70,000</td>
                                      <td className="text-end">60,000</td>
                                      <td className="text-end text-danger">
                                        -10%
                                      </td>
                                    </tr>
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                                      <tr>
                                        <td className="text-center">
                                          {item + 1}
                                        </td>
                                        <td>ㄴㄴ센터</td>
                                        <td className="text-end">68,500</td>
                                        <td className="text-end">70,000</td>
                                        <td className="text-end">60,000</td>
                                        <td className="text-end">10%</td>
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
                          </Tab>
                          <Tab eventKey="가맹점 - 고객" title="가맹점 - 고객">
                            <div className="tab-content">
                              <h3 className="card_heading mb-20px">
                                가맹점 별 손익
                              </h3>
                              <div className="sales_chart_wrap">
                                <BarChart3 />
                              </div>
                              <div className="table_stats">
                                검색 결과 <span>18</span>건
                              </div>
                              <div className="table_scroll mb-25px">
                                <table className="table table-bordered my_table">
                                  <colgroup>
                                    <col style={{ width: '70px' }} />
                                    <col style={{ width: '259px' }} />
                                    <col style={{ width: '19.86%' }} />
                                    <col style={{ width: '19.86%' }} />
                                    <col style={{ width: '19.86%' }} />
                                    <col style={{ width: '19.86%' }} />
                                  </colgroup>
                                  <thead>
                                    <tr>
                                      <th>NO.</th>
                                      <th>가맹점</th>
                                      <th>매출(천원)</th>
                                      <th>매입(천원)</th>
                                      <th
                                        className={`sorting ${isSortedDown ? 'sorting_down' : 'sorting_up'}`}
                                        onClick={handleSortClick}
                                      >
                                        손익(천원)
                                      </th>
                                      <th>손익율</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    <tr>
                                      <td className="text-center">1</td>
                                      <td>ㄱㄱ센터</td>
                                      <td className="text-end">68,500</td>
                                      <td className="text-end">70,000</td>
                                      <td className="text-end">60,000</td>
                                      <td className="text-end text-danger">
                                        -10%
                                      </td>
                                    </tr>
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                                      <tr>
                                        <td className="text-center">
                                          {item + 1}
                                        </td>
                                        <td>ㄴㄴ센터</td>
                                        <td className="text-end">68,500</td>
                                        <td className="text-end">70,000</td>
                                        <td className="text-end">60,000</td>
                                        <td className="text-end">10%</td>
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
                          </Tab>
                        </Tabs>
                      </div>
                    </div>
                  </div>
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
