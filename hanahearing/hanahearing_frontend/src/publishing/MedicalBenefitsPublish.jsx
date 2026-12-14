import { FooterPublish } from './common/FooterPublish';
import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';

export const MedicalBenefitsPublish = () => {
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
                  보조기기 급여 지급 청구 목록
                </h3>
                <div className="table_stats">
                  검색 결과 <span>18</span>건
                </div>

                <div className="table_scroll mb-25px">
                  <table className="table table-bordered my_table">
                    <colgroup>
                      <col style={{ width: '5%' }} />
                      <col style={{ width: '220px' }} />
                      <col style={{ width: '200px' }} />
                      <col />
                      <col style={{ width: '260px' }} />
                      <col style={{ width: '260px' }} />
                      <col style={{ width: '150px' }} />
                    </colgroup>
                    <thead>
                      <tr>
                        <th>No.</th>
                        <th>판매일</th>
                        <th>고객명</th>
                        <th>상품명</th>
                        <th>보청기 구매 표준계약서</th>
                        <th>보조기기 급여 청구서</th>
                        <th>서류 작성</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                        <tr className={item == 0 ? 'grey' : ''}>
                          <td className="text-center">{item + 1}</td>
                          <td className="text-center">2023.09.11</td>
                          <td className="text-center">강지라</td>
                          <td>Starkey 3 Series 110</td>
                          <td className="text-center">2024.10.04 11:00:33</td>
                          <td className="text-center">2024.01.25 11:00:33</td>
                          <td className="text-center">
                            <button className="btn btn_xs w-80px btn-light color-3 px-0 m-auto">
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
