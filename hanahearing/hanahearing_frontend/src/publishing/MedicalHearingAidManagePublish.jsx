import React from 'react';
import { MenuPublish } from './common/MenuPublish';
import { HeaderPublish } from './common/HeaderPublish';
import { FooterPublish } from './common/FooterPublish';

export const MedicalHearingAidManagePublish = () => {
  return (
    <div className="page_wrapper">
      <div className="menu_container">
        <div className="menu_logo_container"></div>
        <MenuPublish />
      </div>
      <div className="content_container">
        <HeaderPublish
          location={true}
          breadcrumb={true}
          b_title={'의료보험 급여 현황'}
          b_text1={'의료보험 급여 현황'}
        />

        <div className="content_wrapper">
          <div className="content_body">
            <h3 className="page_title mb-20px">의료보험 급여 현황</h3>

            <div className="filter_wrap">
              <div className="d-flex align-items-center justify-content-between">
                <div className="row w-100">
                  <div className="col-md-4 col-12">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        제조사
                      </label>
                      <select className="form-select w-135px">
                        <option>전체</option>
                      </select>
                      <select className="form-select w-135px ms-5px">
                        <option>선택</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button className="btn btn-success color-2 w-80px btn_sm">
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

            <div className="card mycard">
              <div className="card-body">
                <h3 className="card_heading mb-20px">
                  보청기 적합관리 청구 목록
                </h3>
                <div className="table_stats">
                  검색 결과 <span>18</span>건
                </div>

                <div className="table_scroll mb-25px">
                  <table className="table table-bordered my_table">
                    <colgroup>
                      <col style={{ width: '5%' }} />
                      <col style={{ width: '120px' }} />
                      <col style={{ width: '200px' }} />
                      <col style={{ width: '100px' }} />
                      <col style={{ width: '390px' }} />
                      <col />
                      <col style={{ width: '150px' }} />
                    </colgroup>
                    <thead>
                      <tr>
                        <th rowSpan={2}>No.</th>
                        <th rowSpan={2}>판매일</th>
                        <th rowSpan={2}>센터명</th>
                        <th rowSpan={2}>고객명</th>
                        <th rowSpan={2}>상품명</th>
                        <th colSpan={4}>적합차수</th>
                        <th rowSpan={2}>기능</th>
                      </tr>
                      <tr>
                        <th style={{ width: '140px' }}>1차</th>
                        <th style={{ width: '140px' }}>2차</th>
                        <th style={{ width: '140px' }}>3차</th>
                        <th style={{ width: '140px' }}>4차</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item, index) => (
                        <tr className={item == 4 ? 'yellow' : ''}>
                          <td className="text-center">{item + 1}</td>
                          <td className="text-center">2023.09.11</td>
                          <td>하나히어링 강남점</td>
                          <td className="text-center">강지라</td>
                          <td>Starkey 3 Series 110</td>
                          {index === 0 ? (
                            <>
                              <td className="text-center color-gray">
                                조건 미달
                              </td>
                              <td className="text-center color-gray">
                                조건 미달
                              </td>
                              <td className="text-center color-gray">
                                조건 미달
                              </td>
                              <td className="text-center color-gray">
                                조건 미달
                              </td>
                            </>
                          ) : (
                            <>
                              <td className="text-center">작성 가능</td>
                              <td className="text-center">작성 가능</td>
                              <td className="text-center">작성 가능</td>
                              <td className="text-center">작성 가능</td>
                            </>
                          )}
                          <td className="text-center">
                            <button
                              className="btn btn_xs w-80px btn-light color-3 px-0 m-auto"
                              disabled={index === 0}
                            >
                              작성하기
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
  );
};
