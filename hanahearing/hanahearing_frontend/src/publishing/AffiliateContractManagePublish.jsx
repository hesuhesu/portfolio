import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { FilesTreePublish } from './common/FilesTreePublish';
import { FooterPublish } from './common/FooterPublish';

export const AffiliateContractManagePublish = () => {
  return (
    <>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          <MenuPublish />
        </div>
        <div className="content_container">
          <HeaderPublish
            breadcrumb={true}
            b_title={'가맹점 관리'}
            b_text1={'가맹점관리'}
            b_text2={'가맹점 정보'}
          />
          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">가맹점 관리</h3>
              <div className="page_leftbar">
                <div className="page_left_container">
                  <div className="card mycard">
                    <div className="card-body">
                      <div className="d-flex align-items-start justify-content-between mb-15px">
                        <h3 className="card_heading">가맹점 목록</h3>
                        <button className="btn btn-light color-3 w-54px btn_xs ms-20px">
                          추가
                        </button>
                      </div>

                      <FilesTreePublish
                        file={{
                          id: 1,
                          name: '전체',
                          open: true,
                          children: [
                            {
                              id: 2,
                              name: '하나히어링 강남점',
                              children: [],
                            },
                            {
                              id: 2,
                              name: '하나히어링 강남점',
                              children: [],
                            },
                            {
                              id: 2,
                              name: '하나히어링 강남점',
                              children: [],
                            },
                            {
                              id: 2,
                              name: '하나히어링 강남점',
                              children: [],
                            },
                            {
                              id: 2,
                              name: '하나히어링 강남점',
                              children: [],
                            },
                            {
                              id: 2,
                              name: '하나히어링 강남점',
                              children: [],
                            },
                          ],
                        }}
                        depth={1}
                      />
                    </div>
                  </div>
                </div>
                <div className="page_right_container">
                  <Tabs
                    defaultActiveKey="계약서 관리"
                    className="my_tabs mb-20px"
                  >
                    <Tab eventKey="매출입 현황" title="매출입 현황">
                      <div className="tab-content"></div>
                    </Tab>
                    <Tab eventKey="직원 정보" title="직원 정보">
                      <div className="tab-content"></div>
                    </Tab>
                    <Tab eventKey="계약서 관리" title="계약서 관리">
                      <div className="tab-content">
                        <div className="card mycard">
                          <div className="card-body">
                            <h3 className="card_heading mb-20px">
                              계약서 목록
                            </h3>
                            <div className="table_stats">
                              검색 결과 <span>18</span>건
                            </div>

                            <div className="table_scroll mb-25px">
                              <table className="table table-bordered my_table">
                                <colgroup>
                                  <col />
                                  <col />
                                  <col />
                                  <col />
                                  <col />
                                  <col />
                                </colgroup>
                                <thead>
                                  <tr>
                                    <th>No.</th>
                                    <th>가맹점</th>
                                    <th>대표자</th>
                                    <th>계약서 작성 상태</th>
                                    <th>계약서 갱신 일자</th>
                                    <th>D-DAY</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(
                                    (item) => (
                                      <tr className={item == 0 ? 'grey' : ''}>
                                        <td className="text-center">
                                          {item + 1}
                                        </td>
                                        <td className="text-center">
                                          하나히어링 강남점
                                        </td>
                                        <td className="text-center">민지영</td>
                                        <td className="text-center">
                                          {(item + 1 == 1 || item + 1 > 3) && (
                                            <span className="pill_status color-1">
                                              작성중
                                            </span>
                                          )}
                                          {item + 1 == 2 && (
                                            <span className="pill_status color-4">
                                              작성완료
                                            </span>
                                          )}
                                          {item + 1 == 3 && (
                                            <span className="pill_status color-3">
                                              아직불가
                                            </span>
                                          )}
                                        </td>
                                        <td className="text-center">
                                          2026.02.01
                                        </td>
                                        <td
                                          className={
                                            item + 1 == 2
                                              ? 'text-center text-danger'
                                              : 'text-center'
                                          }
                                        >
                                          D -35
                                        </td>
                                      </tr>
                                    ),
                                  )}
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
                              <div className="col-4 d-flex align-items-center justify-content-end"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Tab>
                  </Tabs>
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
