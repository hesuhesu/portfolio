import { FooterPublish } from './common/FooterPublish';
import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';

export const SalesViewPublish = () => {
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
            b_title={'판매관리'}
            b_text1={'판매조회'}
            b_text2={'판매조회'}
          />
          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">판매 조회</h3>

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
                          <th>판매번호</th>
                          <td>A110-0101</td>
                          <th>고객명</th>
                          <td>강지라</td>
                        </tr>
                        <tr>
                          <th>상태</th>
                          <td>판매 완료</td>
                          <th>휴대폰 번호</th>
                          <td>010-1234-5678</td>
                        </tr>
                        <tr>
                          <th>센터명</th>
                          <td>하나히어링 강남점</td>
                          <th>담당자</th>
                          <td>홍길동</td>
                        </tr>
                        <tr>
                          <th>판매일</th>
                          <td>2024.10.14</td>
                          <th></th>
                          <td></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between">
                    <h3 className="card_heading">상품목록</h3>
                    {/* <button className="btn btn_xs w-80px btn-light color-3 px-0">상품 추가</button> */}
                  </div>
                  <div className="table_scroll mt-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '178px' }} />
                        <col style={{ width: '178px' }} />
                        <col style={{ width: '111px' }} />
                        <col />
                        <col style={{ width: '178px' }} />
                        <col style={{ width: '111px' }} />
                        <col style={{ width: '178px' }} />
                        <col style={{ width: '111px' }} />
                        <col style={{ width: '178px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>상품코드</th>
                          <th>제조사</th>
                          <th>분류</th>
                          <th>상품명</th>
                          <th>시리얼 번호</th>
                          <th>방향</th>
                          <th>판매가(원)</th>
                          <th>판매 수량</th>
                          <th>판매 금액(원)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="text-center">SK1029</td>
                          <td className="text-center">Starkey</td>
                          <td className="text-center">보청기</td>
                          <td>Starkey 3 Series 1</td>
                          <td className="text-center">SK0025</td>
                          <td className="text-center">Lt</td>
                          <td className="text-end">150,000</td>
                          <td className="text-center">2</td>
                          <td className="text-end">150,000</td>
                        </tr>
                        <tr>
                          <td className="text-center">SK1029</td>
                          <td className="text-center">Starkey</td>
                          <td className="text-center">보청기</td>
                          <td>Starkey 3 Series 1</td>
                          <td className="text-center">SK0025</td>
                          <td className="text-center">Rt</td>
                          <td className="text-end">150,000</td>
                          <td className="text-center">2</td>
                          <td className="text-end">150,000</td>
                        </tr>
                        <tr>
                          <td className="text-center">SK1029</td>
                          <td className="text-center">Starkey</td>
                          <td className="text-center">보청기</td>
                          <td>Starkey 3 Series 1</td>
                          <td className="text-center">SK0025</td>
                          <td className="text-center">-</td>
                          <td className="text-end">150,000</td>
                          <td className="text-center">2</td>
                          <td className="text-end">150,000</td>
                        </tr>
                        <tr className="sum">
                          <td
                            className="text-center"
                            colSpan={7}
                            style={{ fontWeight: '600' }}
                          >
                            합계
                          </td>
                          <td className="text-center">6</td>
                          <td className="text-end">900,000</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between">
                    <h3 className="card_heading">결제 정보</h3>
                    {/* <button className="btn btn_xs w-80px btn-light color-3 px-0">상품 추가</button> */}
                  </div>
                  <div className="table_scroll mt-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col />
                        <col style={{ width: '400px' }} />
                        <col style={{ width: '400px' }} />
                        <col style={{ width: '400px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th>결제방식</th>
                          <th>결제수단</th>
                          <th>결제금액</th>
                          <th>결제상태</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="text-center">분할결제(1차)</td>
                          <td className="text-center">현금</td>
                          <td className="text-end">400,000원</td>
                          <td className="text-center">결제완료</td>
                        </tr>
                        <tr>
                          <td className="text-center">분할결제(2차)</td>
                          <td className="text-center">-</td>
                          <td className="text-end">300,000원</td>
                          <td className="text-center">결제 중</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="payments_box_wrapper">
                    <div className="payment_box color-1">
                      <div className="title">총 결제 금액</div>
                      <div className="amount">700,000원</div>
                    </div>
                    <div className="payment_box color-2">
                      <div className="title">결제 완료 금액</div>
                      <div className="amount">400,000원</div>
                    </div>
                    <div className="payment_box color-3">
                      <div className="title">미수금</div>
                      <div className="amount">300,000원</div>
                    </div>
                  </div>
                  <div className="d-flex align-items-start justify-content-between mt-20px">
                    <button className="btn btn-light w-90px btn_md">
                      목록
                    </button>
                    <div className="w-100 d-flex align-items-center justify-content-end">
                      <button className="btn btn-success w-125px btn_md">
                        제작신청서 출력
                      </button>
                      <button className="btn btn-primary w-125px btn_md ms-5px">
                        판매계약서 출력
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
