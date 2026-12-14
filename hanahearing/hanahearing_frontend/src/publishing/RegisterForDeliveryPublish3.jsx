import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { FooterPublish } from './common/FooterPublish';

export const RegisterForDeliveryPublish3 = () => {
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
            b_text2={'입고등록'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">입고 등록</h3>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between">
                    <h3 className="card_heading">기본정보</h3>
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
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control"
                              disabled
                            />
                          </td>
                          <th>입고 일자</th>
                          <td className="px-5px">
                            <input
                              type="date"
                              className="form-control"
                              disabled
                            />
                          </td>
                        </tr>
                        <tr>
                          <th>담당자</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control"
                              value={'홍길동'}
                              disabled
                            />
                          </td>
                          <th>주문서</th>
                          <td>
                            <button className="btn btn-light w-130px btn_sm">
                              주문목록 불러오기
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <th>주문번호</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control"
                              disabled
                            />
                          </td>
                          <th>주문일시</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control"
                              disabled
                            />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">입고 품목</h3>

                  <div className="table_scroll mb-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '80px' }} />
                        <col style={{ width: '189px' }} />
                        <col style={{ width: '187px' }} />
                        <col style={{ width: '118px' }} />
                        <col />
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '243px' }} />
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
                          <th>상품코드</th>
                          <th>제조사</th>
                          <th>분류</th>
                          <th>상품명</th>
                          <th>방향</th>
                          <th>시리얼 번호</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[1, 2, 3].map(() => (
                          <tr>
                            <td className="text-center">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id=""
                              />
                            </td>
                            <td className="text-center">SK1029</td>
                            <td className="text-center">Starkey</td>
                            <td className="text-center">보청기</td>
                            <td>Starkey 3 Series 1</td>
                            <td className="text-center">Lt</td>
                            <td className="p-5px">
                              <input
                                type="text"
                                className="form-control"
                                disabled
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="flex-center-end">
                    <button className="btn btn-primary color-2 btn_md w-90px">
                      입고 등록
                    </button>
                  </div>
                </div>
              </div>

              <div className="card mycard">
                <div className="card-body">
                  <h3 className="card_heading mb-20px">주문 정보</h3>

                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '160px' }} />
                        <col style={{ width: '160px' }} />
                        <col style={{ width: '100px' }} />
                        <col />
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '160px' }} />
                        <col style={{ width: '254px' }} />
                        <col />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>상품코드</th>
                          <th>제조사</th>
                          <th>분류</th>
                          <th>상품명</th>
                          <th>방향</th>
                          <th>주문수량</th>
                          <th>입고 대기 수량</th>
                          <th>센터명</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[1, 2, 3].map(() => (
                          <tr>
                            <td className="text-center">SK1029</td>
                            <td className="text-center">Starkey</td>
                            <td className="text-center">보청기</td>
                            <td>Starkey 3 Series 1</td>
                            <td className="text-center">Lt</td>
                            <td className="text-center">1</td>
                            <td className="text-end">1</td>
                            <td>강남점</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="row mt-25px">
                    <div className="col-12 d-flex align-items-center justify-content-end">
                      {/* <button className="btn btn-primary w-90px btn_md" disabled>
                        저장
                      </button> */}
                      <button className="btn btn-light color-4 w-90px btn_md ms-5px">
                        취소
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
