import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { FooterPublish } from './common/FooterPublish';

export const OrderRegistrationPublish2 = () => {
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
            b_title={'주문관리'}
            b_text1={'주문관리'}
            b_text2={'주문등록'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">주문 등록</h3>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between">
                    <h3 className="card_heading">기본정보</h3>
                  </div>

                  <div className="table_scroll mt-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '200px' }} />
                        <col />
                        <col style={{ width: '200px' }} />
                        <col />
                      </colgroup>
                      <tbody>
                        <tr>
                          <th>발주번호</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control"
                              disabled
                            />
                          </td>
                          <th>고객명</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control"
                              value={'강지라'}
                              disabled
                            />
                          </td>
                        </tr>
                        <tr>
                          <th>발주 일시</th>
                          <td>2024.01.03</td>
                          <th>상태</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control"
                              value={'주문완료'}
                              disabled
                            />
                          </td>
                        </tr>
                        <tr>
                          <th>지점명</th>
                          <td>하나히어링 강남점</td>
                          <th>담당자</th>
                          <td>홍길동</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between">
                    <h3 className="card_heading">주문 내역</h3>
                    <button className="btn btn_xs w-80px btn-light color-3 px-0">
                      상품 추가
                    </button>
                  </div>
                  <div className="table_scroll mt-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '100px' }} />
                        <col style={{ width: '284px' }} />
                        <col style={{ width: '183px' }} />
                        <col style={{ width: '126px' }} />
                        <col style={{ width: '126px' }} />
                        <col style={{ width: '126px' }} />
                        <col style={{ width: '120px' }} />
                        <col style={{ width: '100px' }} />
                        <col />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>상품코드</th>
                          <th>제조사</th>
                          <th>분류</th>
                          <th>종류</th>
                          <th>상품명</th>
                          <th>방향</th>
                          <th>단가</th>
                          <th>주문수량</th>
                          <th>구매 금액(원)</th>
                          <th>현 재고</th>
                          <th>주문서 작성</th>
                          <th>삭제</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="text-center">SK1029</td>
                          <td className="text-center">Starkey</td>
                          <td className="text-center">보청기</td>
                          <td className="text-center">귀걸이형</td>
                          <td>Starkey 3 Series 1</td>
                          <td className="text-center">
                            <div className="d-flex justify-content-between px-2">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioCheckDefault1"
                                  checked
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioCheckDefault1"
                                >
                                  Rt
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioCheckDefault2"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioCheckDefault2"
                                >
                                  Lt
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioChecked3"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioChecked3"
                                >
                                  Au
                                </label>
                              </div>
                            </div>
                          </td>
                          <td className="text-end">250,000원</td>
                          <td>
                            <div className="input-group input_controller">
                              <span className="input-group-text">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/icon_minus.svg'
                                  }
                                  alt=""
                                />
                              </span>
                              <input type="text" className="form-control" />
                              <span className="input-group-text">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/icon_plus.svg'
                                  }
                                  alt=""
                                />
                              </span>
                            </div>
                          </td>
                          <td className="text-end">250,000원</td>
                          <td className="text-center">0</td>
                          <td className="text-center">-</td>
                          <td className="text-center">
                            <button className="btn btn-danger w-60px btn_sm m-auto">
                              삭제
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td className="text-center">SK1029</td>
                          <td className="text-center">Starkey</td>
                          <td className="text-center">보청기</td>
                          <td className="text-center">귀걸이형</td>
                          <td>Starkey 3 Series 1</td>
                          <td className="text-center">
                            <div className="d-flex justify-content-between px-2">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioCheckDefault1"
                                  checked
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioCheckDefault1"
                                >
                                  Rt
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioCheckDefault2"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioCheckDefault2"
                                >
                                  Lt
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioChecked3"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioChecked3"
                                >
                                  Au
                                </label>
                              </div>
                            </div>
                          </td>
                          <td className="text-end">250,000원</td>
                          <td>
                            <div className="input-group input_controller">
                              <span className="input-group-text">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/icon_minus.svg'
                                  }
                                  alt=""
                                />
                              </span>
                              <input type="text" className="form-control" />
                              <span className="input-group-text">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/icon_plus.svg'
                                  }
                                  alt=""
                                />
                              </span>
                            </div>
                          </td>
                          <td className="text-end">250,000원</td>
                          <td className="text-center">1</td>
                          <td className="text-center">
                            <button className="btn btn-primary color-3 w-54px btn_xs m-auto">
                              작성
                            </button>
                          </td>
                          <td className="text-center">
                            <button className="btn btn-danger w-60px btn_sm m-auto">
                              삭제
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td className="text-center">SK1029</td>
                          <td className="text-center">Starkey</td>
                          <td className="text-center">배터리</td>
                          <td className="text-center">-</td>
                          <td>Starkey 3 Series 1</td>
                          <td className="text-center">
                            <div className="d-flex justify-content-between px-2">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioCheckDefault1"
                                  checked
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioCheckDefault1"
                                >
                                  Rt
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioCheckDefault2"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioCheckDefault2"
                                >
                                  Lt
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexRadioChecked3"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexRadioChecked3"
                                >
                                  Au
                                </label>
                              </div>
                            </div>
                          </td>
                          <td className="text-end">250,000원</td>
                          <td>
                            <div className="input-group input_controller">
                              <span className="input-group-text">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/icon_minus.svg'
                                  }
                                  alt=""
                                />
                              </span>
                              <input type="text" className="form-control" />
                              <span className="input-group-text">
                                <img
                                  src={
                                    process.env.PUBLIC_URL +
                                    '/assets/icons/icon_plus.svg'
                                  }
                                  alt=""
                                />
                              </span>
                            </div>
                          </td>
                          <td className="text-end">250,000원</td>
                          <td className="text-center">0</td>
                          <td className="text-center">-</td>
                          <td className="text-center">
                            <button className="btn btn-danger w-60px btn_sm m-auto">
                              삭제
                            </button>
                          </td>
                        </tr>
                        <tr className="sum">
                          <td className="text-center f-semibold" colSpan={7}>
                            합계
                          </td>
                          <td className="text-center f-medium">3</td>
                          <td className="text-end f-medium">650,000원</td>
                          <td className="text-center f-medium" colSpan={3}></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="d-flex align-items-center justify-content-end mt-20px">
                    <button
                      className="btn btn-primary color-3 w-90px btn_md"
                      disabled
                    >
                      결제
                    </button>
                    <button
                      className="btn btn-light color-4 w-90px btn_md ms-5px"
                      disabled
                    >
                      취소
                    </button>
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
