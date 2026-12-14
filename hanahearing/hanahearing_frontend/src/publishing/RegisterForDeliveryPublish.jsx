import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { FooterPublish } from './common/FooterPublish';

export const RegisterForDeliveryPublish = () => {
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
              <h3 className="page_title mb-20px">입고 상세</h3>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between">
                    <h3 className="card_heading">주문정보</h3>
                  </div>

                  <div className="table_scroll mt-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '37.5%' }} />
                        <col style={{ width: '200px' }} />
                        <col />
                      </colgroup>
                      <tbody>
                        <tr>
                          <th>입고 번호</th>
                          <td>B110-0101</td>
                          <th>입고 일자</th>
                          <td>2024.11.28</td>
                        </tr>
                        <tr>
                          <th>담당자</th>
                          <td>홍길동</td>
                          <th>주문서</th>
                          <td>
                            <button className="btn btn-light w-130px btn_sm">
                              주문목록 불러오기
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <th>주문번호</th>
                          <td>A110-0101</td>
                          <th>주문일시</th>
                          <td>2024.11.23</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="card mycard">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">입고 상세 정보</h3>
                  <div className="table_stats">
                    검색 결과 <span>18</span>건
                  </div>

                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '80px' }} />
                        <col style={{ width: '160px' }} />
                        <col style={{ width: '160px' }} />
                        <col />
                        <col style={{ width: '180px' }} />
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '160px' }} />
                        <col style={{ width: '241px' }} />
                        <col style={{ width: '179px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>상품코드</th>
                          <th>제조사</th>
                          <th>상품명</th>
                          <th>시리얼 번호</th>
                          <th>방향</th>
                          <th>수량</th>
                          <th>비고</th>
                          <th>센터명</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                          <tr>
                            <td className="text-center">{item + 1}</td>
                            <td className="text-center">SK1029</td>
                            <td className="text-center">Starkey</td>
                            <td>Starkey 3 Series 1</td>
                            <td>세부정보내용</td>
                            <td className="text-center">Lt</td>
                            <td className="text-end">1</td>
                            <td>A110-0101</td>
                            <td>강남점</td>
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
                      <button className="btn btn-light color-2 w-90px btn_md">
                        수정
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
