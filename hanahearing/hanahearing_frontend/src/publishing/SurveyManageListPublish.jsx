import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';

export const SurveyManageListPublish = () => {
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
            b_title={'게시판'}
            b_text1={'게시판'}
            b_text2={'설문지 관리'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">설문지 관리</h3>

              <div className="filter_wrap lbl_120">
                <div className="d-flex align-items-center justify-content-between">
                  <div className="row w-100">
                    <div className="col-md-5 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          설문 기간
                        </label>
                        <RangeDatepicker
                          className={'w-135px'}
                          classNameEnd={'w-135px'}
                          showButtons={true}
                        />
                      </div>
                    </div>
                    <div className="col-md-7 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          설문 이름
                        </label>
                        <input type="text" className="form-control w-200px" />
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="flexCheckDefault1"
                            checked
                          />
                          <label
                            className="form-check-label text-nowrap"
                            htmlFor="flexCheckDefault1"
                          >
                            진행중
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button className="btn btn-success color-2 w-80px btn_sm m-0 px-0">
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
                  <h3 className="card_heading mb-20px">설문 조사 목록</h3>
                  <div className="table_stats">
                    검색 결과 <span>18</span>건
                  </div>

                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '80px' }} />
                        <col style={{ width: '80px' }} />
                        <col />
                        <col style={{ width: '400px' }} />
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '180px' }} />
                        <col style={{ width: '200px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th className="text-center">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                              id=""
                            />
                          </th>
                          <th>No.</th>
                          <th>설문 이름</th>
                          <th>설문기간</th>
                          <th>설문 참여</th>
                          <th>상태</th>
                          <th>등록일</th>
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
                            <td>설문 이름 예시 </td>
                            <td className="text-center">
                              2025.02.09 ~ 2025.03.09
                            </td>
                            <td className="text-center">
                              <span className="pill_status color-1">완료</span>
                              {/* <span className="pill_status color-3">미참여</span> */}
                              {/* <span className="pill_status color-4">진행중</span> */}
                            </td>
                            <td className="text-center">
                              <span className="pill_status color-4">
                                진행중
                              </span>
                              {/* <span className="pill_status color-2">종료</span> */}
                            </td>
                            <td className="text-center">2025.03.09</td>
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
                    <div className="col-4 d-flex align-items-center justify-content-end">
                      <button className="btn btn-primary color-2 w-90px btn_md">
                        설문 등록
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
