import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { FooterPublish } from './common/FooterPublish';

export const OrderCancelPublish = () => {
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
            b_text2={'주문정보'}
          />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">주문관리</h3>

              <div className="box_order_complete">
                <img
                  className="icon_malert"
                  src={
                    process.env.PUBLIC_URL +
                    '/assets/icons/alert_icon_warning.svg'
                  }
                  alt=""
                />
                <p className="p_complete_text">주문이 주문이 취소되었습니다.</p>
                <div className="btn_complete_outer">
                  <button className="btn btn-success btn_md">
                    취소 상세 내역 보기
                  </button>
                  <button className="btn btn-light ms-5px btn_md">
                    주문목록 돌아가기
                  </button>
                </div>
              </div>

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
                          <th>주문번호</th>
                          <td>A110-0101</td>
                          <th>고객명</th>
                          <td>강지라</td>
                        </tr>
                        <tr>
                          <th>주문 일시</th>
                          <td>2024-11-02 11:33:25</td>
                          <th>상태</th>
                          <td>
                            <span className="pill_status color-2">
                              주문취소
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <th>지점명</th>
                          <td>하나히어링 강남점</td>
                          <th>담당자</th>
                          <td>홍길동</td>
                        </tr>
                        <tr>
                          <th>주문 상품</th>
                          <td colSpan={3}>Starkey 3 Series 1 외 2건</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between">
                    <h3 className="card_heading">결제 정보</h3>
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
                          <th>세금계산서 발급</th>
                          <td>발급</td>
                        </tr>
                      </tbody>
                    </table>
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
