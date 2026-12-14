import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';

export const AnnouncementsPublish = () => {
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
            b_text2={'공지사항'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">공지사항</h3>

              <div className="filter_wrap lbl_120">
                <div className="row">
                  <div className="col-md-5 col-12">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        작성 일시
                      </label>
                      <RangeDatepicker
                        className={'w-135px'}
                        classNameEnd={'w-135px'}
                        showButtons={true}
                      />
                    </div>
                  </div>
                  <div className="col-md-3 col-12">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        작성자
                      </label>
                      <input type="text" className="form-control w-200px" />
                    </div>
                  </div>
                  <div className="col-md-4 col-12">
                    <div className="frm_row">
                      <label htmlFor="" className="form-label frm_label">
                        제목 + 내용
                      </label>
                      <div className="frm_row d-flex justify-content-between w-100">
                        <input type="text" className="form-control w-200px" />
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
              </div>

              <div className="tab-content">
                <div className="card mycard">
                  <div className="card-body">
                    <h3 className="card_heading mb-20px">공지사항 목록</h3>

                    <div className="table_stats">
                      검색 결과 <span>18</span>건
                    </div>

                    <div className="table_scroll mb-25px">
                      <table className="table table-bordered my_table">
                        <colgroup>
                          <col style={{ width: '80px' }} />
                          <col />
                          <col style={{ width: '250px' }} />
                          <col style={{ width: '250px' }} />
                          <col style={{ width: '250px' }} />
                        </colgroup>
                        <thead>
                          <tr>
                            <th>No.</th>
                            <th>제목</th>
                            <th>작성자</th>
                            <th>작성일자</th>
                            <th>조회수</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                            <tr>
                              <td className="text-center">{item + 1}</td>
                              <td>2024 사내 업무 시스템 변경</td>
                              <td className="text-center">강지라</td>
                              <td className="text-center">2024.02.01</td>
                              <td className="text-center">1</td>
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
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
