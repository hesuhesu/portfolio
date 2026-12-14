import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { MenuPublish2 } from './common/MenuPublish2';
import { FooterPublish } from './common/FooterPublish';

export const OneOneListPublish = () => {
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
            b_text2={'1:1 문의'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">1:1 문의</h3>

              <div className="tab-content">
                <div className="card mycard">
                  <div className="card-body">
                    <h3 className="card_heading mb-20px">1:1 문의 내역 목록</h3>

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
                        </colgroup>
                        <thead>
                          <tr>
                            <th>No.</th>
                            <th>제목</th>
                            <th>작성자</th>
                            <th>작성일시</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                            <tr>
                              <td className="text-center">{item + 1}</td>
                              <td>
                                <div className="d-flex align-items-center">
                                  문의 드립니다.
                                  <span className="td_txt_blue">[2]</span>
                                  <span className="td_txt_red">N</span>
                                </div>
                              </td>
                              <td className="text-center">민지영</td>
                              <td className="text-center">2024.02.01</td>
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
                      <div className="col-4 flex-center-end">
                        <button className="btn btn-primary color-2 w-100px btn_md px-0">
                          게시글 등록
                        </button>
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
