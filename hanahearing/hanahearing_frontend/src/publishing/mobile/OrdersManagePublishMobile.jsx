import { MobileHeaderPublish } from './MobileHeaderPublish';
import { MobileFooterPublish } from './MobileFooterPublish';

export const OrdersManagePublishMobile = () => {
  return (
    <>
      <div className="mobile-wrapper">
        <div className="">
          <MobileHeaderPublish />
        </div>
        <div className="content_container">
          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-15px">주문 조회</h3>

              <div className="filter_wrap mobile_f_wrapper">
                <div className="row">
                  <div className="mobile_filter_wrap f-medium">
                    <label htmlFor="" className="form-label frm_label">
                      주문번호
                    </label>
                    <input type="text" className="form-control w-200px" />
                  </div>
                  <div className="mobile_filter_wrap f-medium">
                    <label htmlFor="" className="form-label frm_label">
                      주문기간
                    </label>
                    <div className="frm_field input_date mobile-date">
                      <input type="date" className="form-control " />
                      <div className="mobile-input-wrap ">
                        <span className="txt_range">-</span>
                        <input type="date" className="form-control me-0" />
                      </div>
                    </div>
                  </div>
                  <div className="mobile_filter_wrap f-medium">
                    <label htmlFor="" className="form-label frm_label">
                      검색어
                    </label>
                    <div className="frm_field input_date mobile-date">
                      <input
                        type="text"
                        className="form-control w-200px"
                        placeholder="상품명/제조사"
                      />
                      <div className="frm_row d-flex justify-content-end mt-15px">
                        <button className="btn btn-success color-2 w-80px btn_sm">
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

              <div className="card mycard">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">주문 목록</h3>
                  <div className="table_stats">
                    검색 결과 <span>18</span>건
                  </div>

                  <table className="table table-bordered my_table mw-unset m-0 my_mobile_table">
                    <colgroup>
                      <col style={{ width: '33.3%' }} />
                      <col />
                    </colgroup>
                    <tbody className="border-7n">
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                        <>
                          <tr>
                            <th>No.</th>
                            <td className="p-5px">{item + 1}</td>
                          </tr>
                          <tr>
                            <th>지점명</th>
                            <td className="p-5px">하나히어링 강남점</td>
                          </tr>
                          <tr>
                            <th>주문번호</th>
                            <td className="p-5px">A110-0101</td>
                          </tr>
                          <tr>
                            <th>주문 일시</th>
                            <td className="p-5px">2024.10.04 11:20:02</td>
                          </tr>
                          <tr>
                            <th>고객명</th>
                            <td className="p-5px">강동연</td>
                          </tr>
                          <tr>
                            <th>담당자</th>
                            <td className="p-5px">김동찬</td>
                          </tr>
                          <tr>
                            <th>상태</th>
                            <td className="p-5px">
                              <span className="pill_status color-1">
                                주문완료
                              </span>
                            </td>
                          </tr>
                        </>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div
                className="row mt-25px mobile-pagination"
                style={{ marginTop: '15px' }}
              >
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
                            process.env.PUBLIC_URL + '/assets/icons/pg_next.png'
                          }
                          alt="Next Page"
                          className=""
                        />
                      </li>
                      <li className="pg_nav">
                        <img
                          src={
                            process.env.PUBLIC_URL + '/assets/icons/pg_last.png'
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
            <MobileFooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
