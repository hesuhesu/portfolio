import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';

export const ProductManagePublish = () => {
  return (
    <>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          {/* <div className="menu_logo_container type2"></div> */}
          <MenuPublish2 />
        </div>
        <div className="content_container">
          <HeaderPublish />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">상품조회</h3>

              <div className="filter_wrap">
                <div className="row mb-20px">
                  <div className="col-md-4 col-12">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        센터명
                      </label>
                      <select className="form-select w-300px">
                        <option>하나히어링 강남점</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-8 col-12">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        분류
                      </label>
                      <select className="form-select w-135px">
                        <option>상품종류</option>
                      </select>
                      <select className="form-select w-135px ms-5px">
                        <option>제조사</option>
                      </select>
                      <select className="form-select w-135px ms-5px">
                        <option>플랫폼</option>
                      </select>
                      <select className="form-select w-135px ms-5px">
                        <option>타입</option>
                      </select>
                      <select className="form-select w-135px ms-5px">
                        <option>출력</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-4 col-12">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        구분
                      </label>
                      <select className="form-select w-135px">
                        <option>전체</option>
                      </select>
                      <input
                        type="text"
                        className="form-control ms-5px w-160px"
                      />
                      <div className="form-check ms-15px">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="flexCheckDefault1"
                          checked
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexCheckDefault1"
                        >
                          프로모션 조회
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-8 col-12">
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
                    <h3 className="card_heading">상품 목록</h3>
                    <button className="btn btn-success w-80px btn_md ms-20px">
                      재고관리
                    </button>
                  </div>
                  <div className="table_stats">
                    검색 결과 <span>18</span>건
                  </div>

                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '80px' }} />
                        <col style={{ width: '80px' }} />
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '200px' }} />
                        <col />
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '200px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id=""
                            />
                          </th>
                          <th>No.</th>
                          <th>분류</th>
                          <th>제조사</th>
                          <th>상품명</th>
                          <th>S지점가</th>
                          <th>프로모션</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                          <tr className={item == 0 ? 'grey' : ''}>
                            <td className="text-center">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id=""
                                checked={item == 0 ? true : false}
                              />
                            </td>
                            <td className="text-center">{item + 1}</td>
                            <td className="text-center">보청기</td>
                            <td className="text-center">Starkey</td>
                            <td>Starkey 3 Series 1</td>
                            <td className="text-end">1,030,454</td>
                            <td className="text-center">
                              <span className="pill_status color-4">
                                진행중
                              </span>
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
                          <li className="pg_nav">
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/icons/pg_first_disabled.png'
                              }
                              alt="First Page"
                              className=""
                            />
                          </li>
                          <li className="pg_nav">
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
                    <div className="col-4 d-flex align-items-center justify-content-end">
                      <button className="btn btn-primary color-2 w-90px btn_md">
                        등록
                      </button>
                      <button className="btn btn-danger w-90px btn_md ms-5px">
                        삭제
                      </button>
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
