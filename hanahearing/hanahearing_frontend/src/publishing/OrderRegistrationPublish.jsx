import { FooterPublish } from './common/FooterPublish';
import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';

export const OrderRegistrationPublish = () => {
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
                        <col style={{ width: '37.5%' }} />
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
                        <col style={{ width: '7.5%' }} />
                        <col style={{ width: '7.5%' }} />
                        <col style={{ width: '7.5%' }} />
                        <col style={{ width: '7.5%' }} />
                        <col style={{ width: '17.93%' }} />
                        <col style={{ width: '5.87%' }} />
                        <col style={{ width: '9.37%' }} />
                        <col style={{ width: '7.81%' }} />
                        <col style={{ width: '9.37%' }} />
                        <col style={{ width: '7.5%' }} />
                        <col style={{ width: '6.25%' }} />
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
                          <td className="text-center" colSpan={12}>
                            주문 내역이 없습니다.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="d-flex align-items-start justify-content-between mt-20px">
                    <div className="w-100">
                      <div className="delivery_details mt-2">
                        <div>
                          <span>배송</span>주문 날로부터 최대 2일 소요
                        </div>
                        <div>
                          <span>교환</span>상품 수령으로부터 10일 이내
                        </div>
                        <div>
                          <span>환불</span>상품 수령으로부터 60일 이내
                        </div>
                        <div>
                          <span>수리</span>접수일자로부터 10일이내
                        </div>
                      </div>
                    </div>
                    <div className="w-100 d-flex align-items-center justify-content-end">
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
            </div>
            <FooterPublish />
          </div>
        </div>
      </div>
    </>
  );
};
