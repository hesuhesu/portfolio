import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { FooterPublish } from './common/FooterPublish';
import RangeDatepicker from '../common/component/datepicker/RangeDatepicker';

export const IncomingManagePublish = () => {
  return (
    <>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          <MenuPublish />
        </div>
        <div className="content_container">
          <HeaderPublish
            location={true}
            breadcrumb={true}
            b_title={'입고관리'}
            b_text1={'입고관리'}
            b_text2={''}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">입고관리</h3>

              <div className="filter_wrap lbl_120">
                <div className="d-flex align-items-center justify-content-between">
                  <div className="row w-100">
                    <div className="col-md-3 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          주문번호
                        </label>
                        <input type="text" className="form-control w-200px" />
                      </div>
                    </div>
                    <div className="col-md-5 col-12 px-0">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          기간
                        </label>
                        <RangeDatepicker
                          className={'w-135px'}
                          classNameEnd={'w-135px'}
                          showButtons={true}
                        />
                      </div>
                    </div>
                    <div className="col-md-4 col-12">
                      <div className="frm_row">
                        <label htmlFor="" className="form-label frm_label">
                          검색어
                        </label>
                        <input
                          type="text"
                          className="form-control w-200px"
                          placeholder="상품명/제조사"
                        />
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
                  <h3 className="card_heading mb-20px">입고 목록</h3>
                  <div className="table_stats">
                    검색 결과 <span>18</span>건
                  </div>

                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '80px' }} />
                        <col style={{ width: '380px' }} />
                        <col style={{ width: '380px' }} />
                        <col style={{ width: '380px' }} />
                        <col />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>입고번호</th>
                          <th>주문번호</th>
                          <th>주문번호</th>
                          <th>담당자</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                          <tr>
                            <td className="text-center">{item + 1}</td>
                            <td className="text-center">B110-0101</td>
                            <td className="text-center">A110-0101</td>
                            <td className="text-center">2024.10.14</td>
                            <td className="text-center">김동찬</td>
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
                        입고 등록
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
