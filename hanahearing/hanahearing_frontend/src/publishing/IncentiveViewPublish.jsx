import { FooterPublish } from './common/FooterPublish';
import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';

export const IncentiveViewPublish = () => {
  return (
    <div className="page_wrapper">
      <div className="menu_container">
        <div className="menu_logo_container"></div>
        <MenuPublish />
      </div>
      <div className="content_container">
        <HeaderPublish
          location={true}
          breadcrumb={true}
          b_title={'인센티브조회'}
          b_text1={'인센티브조회'}
          b_text2={'주문 상세 조회'}
        />
        <div className="content_wrapper">
          <div className="content_body">
            <h3 className="page_title mb-20px">주문 상세 조회</h3>

            <div className="card mycard mb-20px">
              <div className="card-body">
                <div className="d-flex align-items-start justify-content-between">
                  <h3 className="card_heading">기본정보</h3>
                </div>

                <div className="table_scroll mt-20px">
                  <table className="table table-bordered my_table">
                    <colgroup>
                      <col style={{ width: '200px' }} />
                      <col style={{ width: '600px' }} />
                      <col style={{ width: '200px' }} />
                      <col style={{ width: '600px' }} />
                    </colgroup>
                    <tbody>
                      <tr>
                        <th>발주번호</th>
                        <td>A110-0101</td>
                        <th>고객명</th>
                        <td>강지라</td>
                      </tr>
                      <tr>
                        <th>발주 일시</th>
                        <td>2024-11-02 1:33:25</td>
                        <th>상태</th>
                        <td>
                          <span class="pill_status color-1">발주완료</span>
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
                  <h3 className="card_heading">상품목록</h3>
                </div>
                <div className="table_scroll mt-20px">
                  <table className="table table-bordered my_table">
                    <colgroup>
                      <col style={{ width: '140px' }} />
                      <col style={{ width: '140px' }} />
                      <col style={{ width: '140px' }} />
                      <col style={{ width: '140px' }} />
                      <col />
                      <col style={{ width: '110px' }} />
                      <col style={{ width: '150px' }} />
                      <col style={{ width: '120px' }} />
                      <col style={{ width: '140px' }} />
                      <col style={{ width: '150px' }} />
                      <col style={{ width: '110px' }} />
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
                        <th>발주수량</th>
                        <th>인센티브</th>
                        <th>구매 금액(원)</th>
                        <th>발주서 보기</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="text-center">SK1029</td>
                        <td className="text-center">Starkey</td>
                        <td className="text-center">보청기</td>
                        <td className="text-center">귀걸이형</td>
                        <td>Starkey 3 Series 1</td>
                        <td className="text-center">Lt</td>
                        <td className="text-end">150,000</td>
                        <td className="text-center">2</td>
                        <td className="text-end">15,000</td>
                        <td className="text-end">150,000</td>
                        <td className="text-center">-</td>
                      </tr>
                      <tr>
                        <td className="text-center">SK1029</td>
                        <td className="text-center">Starkey</td>
                        <td className="text-center">보청기</td>
                        <td className="text-center">귀속형</td>
                        <td>Starkey 3 Series 1</td>
                        <td className="text-center">Rt</td>
                        <td className="text-end">150,000</td>
                        <td className="text-center">2</td>
                        <td className="text-end">15,000</td>
                        <td className="text-end">150,000</td>
                        <td className="text-center">
                          <button className="btn btn_xs w-80px btn-light color-2 px-0 m-auto">
                            상세보기
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="text-center">SK1029</td>
                        <td className="text-center">Starkey</td>
                        <td className="text-center">배터리</td>
                        <td className="text-center">-</td>
                        <td>Starkey 3 Series 1</td>
                        <td className="text-center">-</td>
                        <td className="text-end">150,000</td>
                        <td className="text-center">2</td>
                        <td className="text-end">15,000</td>
                        <td className="text-end">150,000</td>
                        <td className="text-center">-</td>
                      </tr>
                      <tr className="sum">
                        <td
                          className="text-center"
                          colSpan={7}
                          style={{ fontWeight: '600' }}
                        >
                          합계
                        </td>
                        <td className="text-center f-semibold">6</td>
                        <td className="text-end">45,000</td>
                        <td className="text-end">450,000</td>
                        <td className="text-end"></td>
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
                </div>
                <div className="table_scroll mt-20px">
                  <table className="table table-bordered my_table">
                    <colgroup>
                      <col style={{ width: '200px' }} />
                      <col style={{ width: '600px' }} />
                      <col style={{ width: '200px' }} />
                      <col style={{ width: '600px' }} />
                    </colgroup>
                    <tbody>
                      <tr>
                        <th>결제 금액</th>
                        <td>450,000원</td>
                        <th>결제 수단</th>
                        <td>예치금 결제</td>
                      </tr>
                      <tr>
                        <th>결제 상태</th>
                        <td>결제 완료</td>
                        <th>결제 일시</th>
                        <td>2024.10.04 11:22:34</td>
                      </tr>
                      <tr>
                        <th>결제 후 잔여 예치금</th>
                        <td>370,000원</td>
                        <th></th>
                        <td></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="d-flex align-items-start justify-content-between mt-20px">
                  <button className="btn btn-light w-90px btn_md">목록</button>
                </div>
              </div>
            </div>
          </div>
          <FooterPublish />
        </div>
      </div>
    </div>
  );
};
