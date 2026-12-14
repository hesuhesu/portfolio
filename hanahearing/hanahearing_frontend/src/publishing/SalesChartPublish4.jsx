import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { FooterPublish } from './common/FooterPublish';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';
import { BarChart3 } from './common/BarChart3';
import { BarChart4 } from './common/BarChart4';
import { useState } from 'react';

export const SalesChartPublish4 = () => {
  const barChartData = [
    {
      label: '등록 수(건)',
      data: [7, 5, 22, 18, 15, 22, 20, 8, 20, 15, 12],
      backgroundColor: '#1CBEB1',
    },
  ];

  const [activeTab, setActiveTab] = useState('등록 현황');

  const renderFilterContent = () => {
    if (activeTab === '등록 현황') {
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
    } else {
      // 다른 탭의 기본 필터 영역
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
              <h3 className="page_title mb-20px">고객 통계</h3>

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
                defaultActiveKey="등록 현황"
                className="my_tabs mb-20px"
                onSelect={(key) => setActiveTab(key)}
              >
                <Tab eventKey="등록 현황" title="등록 현황">
                  <div className="tab-content">
                    <div className="card mycard">
                      <div className="card-body">
                        <div className="d-flex align-items-start justify-content-between  mb-20px">
                          <h3 className="card_heading">고객 통계</h3>
                          <div
                            class="btn-group my_textsubs_btns"
                            role="group"
                            aria-label="Basic outlined"
                          >
                            <button type="button" className="active">
                              기본 정렬
                            </button>
                            <button type="button">오름차순</button>
                            <button type="button">내림차순</button>
                          </div>
                        </div>

                        <div className="sales_chart_wrap mb-0">
                          {/* <BarChart3 datasets={barChartData} /> */}
                          <div className="no_data_wrap">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/no_data_icon.png'
                              }
                              alt="no data icon"
                            />
                            <p>조회된 데이터가 없습니다.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Tab>
                <Tab eventKey="업무 현황" title="업무 현황">
                  <div className="tab-content">
                    <div className="card mycard">
                      <div className="card-body">
                        <Tabs
                          defaultActiveKey="일별"
                          className="my_subtabs mb-20px"
                        >
                          <Tab eventKey="일별" title="일별">
                            <div className="tab-content">
                              <div className="d-flex align-items-start justify-content-between  mb-20px">
                                <h3 className="card_heading">고객 통계</h3>
                                <div
                                  class="btn-group my_textsubs_btns"
                                  role="group"
                                  aria-label="Basic outlined"
                                >
                                  <button type="button" className="active">
                                    오름차순
                                  </button>
                                  <button type="button">내림차순</button>
                                </div>
                              </div>
                              <div className="sales_chart_wrap mb-0">
                                <div className="no_data_wrap">
                                  <img
                                    src={
                                      process.env.PUBLIC_URL +
                                      '/assets/icons/no_data_icon.png'
                                    }
                                    alt="no data icon"
                                  />
                                  <p>조회된 데이터가 없습니다.</p>
                                </div>
                              </div>
                            </div>
                          </Tab>
                          <Tab eventKey="가맹점별" title="가맹점별">
                            <div className="tab-content">
                              <div className="d-flex align-items-start justify-content-between  mb-20px">
                                <h3 className="card_heading">고객 통계</h3>
                                <select
                                  name="categoryId"
                                  class="form-select w-110px"
                                >
                                  <option>기본</option>
                                  <option>예약-오름차순</option>
                                  <option>예약-내림차순</option>
                                  <option>판매-오름차순</option>
                                  <option>판매-내림차순</option>
                                  <option>수리-오름차순</option>
                                  <option>수리-내림차순</option>
                                  <option>체험-오름차순</option>
                                  <option>체험-내림차순</option>
                                </select>
                              </div>

                              <div className="sales_chart_wrap mb-0">
                                <div className="no_data_wrap">
                                  <img
                                    src={
                                      process.env.PUBLIC_URL +
                                      '/assets/icons/no_data_icon.png'
                                    }
                                    alt="no data icon"
                                  />
                                  <p>조회된 데이터가 없습니다.</p>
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
