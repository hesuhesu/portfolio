import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';

export const HeadquarterProcessingPublish = () => {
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
            b_title={'본부처리내역'}
            b_text1={'본부처리내역'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">본부처리내역 </h3>

              <div className="filter_wrap">
                <div className="row">
                  <div className="col-md-3 col-12 my_filter_2_5">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        센터명
                      </label>
                      <select className="form-select w-200px">
                        <option>하나히어링 강남점</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-2 col-12">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        구분
                      </label>
                      <select className="form-select w-135px">
                        <option>전체</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-2 col-12">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        담당자
                      </label>
                      <select className="form-select w-135px">
                        <option>오채영</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-3 col-12">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        일자
                      </label>
                      <RangeDatepicker
                        className={'w-135px'}
                        classNameEnd={'w-135px'}
                      />
                    </div>
                  </div>
                  <div className="col-md-3 col-12 my_filter_2_8">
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
                  <div className="d-flex align-items-start justify-content-between">
                    <h3 className="card_heading mb-20px">본부처리내역 목록</h3>
                  </div>
                  <div className="table_stats">
                    검색 결과 <span>18</span>건
                  </div>

                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '80px' }} />
                        <col style={{ width: '380px' }} />
                        <col style={{ width: '300px' }} />
                        <col style={{ width: '250px' }} />
                        <col style={{ width: '350px' }} />
                        <col />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>센터명</th>
                          <th>구분</th>
                          <th>담당자</th>
                          <th>처리일시</th>
                          <th>처리상태</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="text-center">1</td>
                          <td>하나히어링 강남점</td>
                          <td className="text-center">반품 승인</td>
                          <td className="text-center">오채영</td>
                          <td className="text-center">2025.07.30 11:00:22</td>
                          <td className="text-center">
                            <button className="btn btn_xs w-116px btn-light px-0 m-auto">
                              상세페이지로
                            </button>
                          </td>
                        </tr>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                          <tr>
                            <td className="text-center">{item + 1}</td>
                            <td>하나히어링 강남점</td>
                            <td className="text-center">반품 승인</td>
                            <td className="text-center">오채영</td>
                            <td className="text-center">2025.07.30 11:00:22</td>
                            <td className="text-center">
                              <button className="btn btn_xs w-60px btn-light px-0 m-auto">
                                이동
                              </button>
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
