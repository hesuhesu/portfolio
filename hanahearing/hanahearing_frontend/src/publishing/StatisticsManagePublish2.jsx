import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { FooterPublish } from './common/FooterPublish';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';

export const StatisticsManagePublish2 = () => {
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
              <h3 className="page_title mb-20px">통계 상세</h3>

              <div className="filter_wrap lbl_120">
                <div className="row">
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

              <Tabs defaultActiveKey="매출입 현황" className="my_tabs mb-20px">
                <Tab eventKey="매출입 현황" title="매출입 현황">
                  <div className="tab-content">
                    <div className="card mycard">
                      <div className="card-body">
                        <div className="table_stats">
                          검색 결과 <span>18</span>건
                        </div>

                        <div className="table_scroll mb-25px">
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
                                <tr className={item == 0 ? 'grey' : ''}>
                                  <td className="text-center">2023.09.01</td>
                                  <td className="text-center">
                                    <span className="pill_status color-4">
                                      매출
                                    </span>
                                  </td>
                                  <td>판매</td>
                                  <td>Starkey 3 Series 110</td>
                                  <td className="text-end">60,000</td>
                                </tr>
                              ))}
                              <tr className="sum">
                                <td
                                  className="f-medium text-center"
                                  colSpan={2}
                                >
                                  매출 합계
                                </td>
                                <td className="f-medium text-end">1,050,000</td>
                                <td className="f-medium text-center">
                                  매입 합계
                                </td>
                                <td className="f-medium text-end">
                                  100,00,000
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <div className="row mt-20px">
                          <div className="col-md-6 col-12">
                            <button className="btn btn-light btn_md w-90px">
                              목록
                            </button>
                          </div>
                          <div className="col-md-6 col-12 d-flex align-items-center justify-content-end"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Tab>
                <Tab eventKey="제조사 마진율" title="제조사 마진율">
                  <div className="tab-content"></div>
                </Tab>
                <Tab eventKey="가맹점 마진율" title="가맹점 마진율">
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
