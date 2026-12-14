import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { FooterPublish } from './common/FooterPublish';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';

export const DepositFollowupPublish3 = () => {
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
            b_title={'예치금/후입금'}
            b_text1={'후입금 조회'}
            b_text2={''}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">후입금 조회</h3>

              <div className="box_branch">
                <div className="branch_name">
                  <div>하나히어링 강남점</div>
                  <div className="warning_box">
                    <img
                      src={
                        process.env.PUBLIC_URL + '/assets/icons/img_pop01.svg'
                      }
                      alt=""
                    />
                    미수금 납부 기한이 초과되어 주문이 제한될 수 있습니다.
                  </div>
                </div>
                <div className="branch_text">
                  <div>총 후입금</div>
                  <div>
                    1,300,000<span className="ms-3px">원</span>
                  </div>
                  <button className="btn btn-primary color-3 w-100px btn_sm">
                    후입금 납부
                  </button>
                </div>
              </div>

              <div className="d-flex align-items-center justify-content-between">
                <Tabs
                  defaultActiveKey="결제완료 사용 내역"
                  className="my_tabs mb-20px"
                >
                  <Tab eventKey="전체" title="전체">
                    <div className="tab-content"></div>
                  </Tab>
                  <Tab eventKey="미수금 사용 내역" title="미수금 사용 내역">
                    <div className="tab-content"></div>
                  </Tab>
                  <Tab eventKey="결제완료 사용 내역" title="결제완료 사용 내역">
                    <div className="tab-content"></div>
                  </Tab>
                </Tabs>
                <div className="frm_row">
                  <label htmlFor="" className="form-label frm_label">
                    구분
                  </label>
                  <select className="form-select w-135px">
                    <option></option>
                  </select>
                  <label htmlFor="" className="form-label frm_label ms-5">
                    기간
                  </label>
                  <RangeDatepicker classNameEnd={'me-0'} />
                  <button className="btn btn-success color-2 w-80px btn_sm ms-5px">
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

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="table_stats">
                    검색 결과 <span>18</span>건
                  </div>

                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '80px' }} />
                        <col />
                        <col style={{ width: '380px' }} />
                        <col style={{ width: '380px' }} />
                        <col style={{ width: '380px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>센터명</th>
                          <th>구분</th>
                          <th>금액(원)</th>
                          <th>일자</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                          <tr className={item == 0 ? 'grey' : ''}>
                            <td className="text-center">{item + 1}</td>
                            <td>하나히어링 강남점</td>
                            <td className="text-center">미수금</td>
                            <td className="text-end">-500,000</td>
                            <td className="text-center">2024.01.25</td>
                          </tr>
                        ))}
                        <tr className="sum">
                          <td colSpan={4} className="text-center f-semibold">
                            현재 총 미수금
                          </td>
                          <td className="text-end f-medium">40,000,000</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="row mt-25px">
                    <div className="col-4 pe-0">
                      {/* <div className="delivery_details mt-2">
                          <div><span>배송</span>주문 날로부터 최대 2일 소요</div>
                          <div><span>배송</span>주문 날로부터 최대 2일 소요</div>
                          <div><span>배송</span>주문 날로부터 최대 2일 소요</div>
                      </div> */}
                    </div>
                    <div className="col-4 px-0">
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
                    <div className="col-4 ps-0"></div>
                  </div>
                </div>
              </div>

              <div className="card mycard">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">
                    미수금 내역 상세 정보
                  </h3>

                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '266px' }} />
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '200px' }} />
                        <col />
                        <col style={{ width: '201px' }} />
                        <col style={{ width: '201px' }} />
                        <col style={{ width: '267px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>일자</th>
                          <th>구분</th>
                          <th>분류</th>
                          <th>상품명</th>
                          <th>단가(원)</th>
                          <th>수량</th>
                          <th>결제 금액(원)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[0, 1, 2].map((item) => (
                          <tr>
                            <td className="text-center">2024.10.01</td>
                            <td className="text-center">발주</td>
                            <td className="text-center">배터리</td>
                            <td>Starkey 3 Series 1</td>
                            <td className="text-end">100,000</td>
                            <td className="text-center">1</td>
                            <td className="text-end">100,000</td>
                          </tr>
                        ))}
                        <tr className="sum">
                          <td colSpan={5} className="text-center f-semibold">
                            합계
                          </td>
                          <td className="text-center f-medium">3</td>
                          <td className="text-end f-medium">700,000</td>
                        </tr>
                      </tbody>
                    </table>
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
