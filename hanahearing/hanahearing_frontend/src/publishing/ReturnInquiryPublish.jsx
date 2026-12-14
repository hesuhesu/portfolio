import { MenuPublish } from './common/MenuPublish';
import { HeaderPublish } from './common/HeaderPublish';
import { FooterPublish } from './common/FooterPublish';

export const ReturnInquiryPublish = () => {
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
          b_title={'반품관리'}
          b_text1={'반품관리'}
          b_text2={'반품 조회'}
        />

        <div className="content_wrapper">
          <div className="content_body">
            <h3 className="page_title mb-20px">반품 조회</h3>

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
                        <th>반품번호</th>
                        <td>A110-0101</td>
                        <th>고객명</th>
                        <td>강지라</td>
                      </tr>
                      <tr>
                        <th>판매번호</th>
                        <td>A110-0103</td>
                        <th>판매일자</th>
                        <td>2024.10.02</td>
                      </tr>
                      <tr>
                        <th>반품일자</th>
                        <td>2024.10.15</td>
                        <th>담당자</th>
                        <td>홍길동</td>
                      </tr>
                      <tr>
                        <th>센터명</th>
                        <td>하나히어링 강남점</td>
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
                </div>
                <div className="table_scroll mt-20px">
                  <table className="table table-bordered my_table return-inquiry">
                    <colgroup>
                      <col style={{ width: '160px' }} />
                      <col />
                      <col style={{ width: '130px' }} />
                      <col style={{ width: '100px' }} />
                      <col style={{ width: '100px' }} />
                      <col style={{ width: '160px' }} />
                      <col style={{ width: '160px' }} />
                      <col style={{ width: '160px' }} />
                      <col style={{ width: '100px' }} />
                      <col style={{ width: '160px' }} />
                      <col style={{ width: '160px' }} />
                    </colgroup>
                    <thead>
                      <tr>
                        <th>상품코드</th>
                        <th>상품명</th>
                        <th>시리얼 번호</th>
                        <th>종류</th>
                        <th>수량</th>
                        <th>결제 금액(원)</th>
                        <th>환불수단(가맹점)</th>
                        <th>환불여부(가맹점)</th>
                        <th>반품방법</th>
                        <th>환불여부(고객)</th>
                        <th>반품금액(가맹점)(원)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="text-center">SK1029</td>
                        <td>Starkey 3 Series 110</td>
                        <td className="text-center">SK0025</td>
                        <td className="text-center">귀걸이형</td>
                        <td className="text-center">1</td>
                        <td className="text-end">300,000</td>
                        <td className="text-center">
                          <span class="pill_status color-3">불가능</span>
                        </td>
                        <td className="text-center">신용카드</td>
                        <td className="text-center">일반반품</td>
                        <td className="text-center">
                          <span className="color-1">예치금결제</span>
                        </td>
                        <td className="text-end">150,000</td>
                      </tr>
                      <tr>
                        <td className="text-center">SK1029</td>
                        <td>Starkey 3 Series 110</td>
                        <td className="text-center">SK0025</td>
                        <td className="text-center">귓속형</td>
                        <td className="text-center">1</td>
                        <td className="text-end">350,000</td>
                        <td className="text-center">
                          <span class="pill_status color-4">가능</span>
                        </td>
                        <td className="text-center">신용카드</td>
                        <td className="text-center">공장반품</td>
                        <td className="text-center">
                          <span className="color-2">후입금결제</span>
                        </td>
                        <td className="text-end">200,000</td>
                      </tr>
                      <tr>
                        <td className="text-center">SK1029</td>
                        <td>Starkey 3 Series 110</td>
                        <td className="text-center">SK0025</td>
                        <td className="text-center">귓속형</td>
                        <td className="text-center">1</td>
                        <td className="text-end">350,000</td>
                        <td className="text-center">
                          <span class="pill_status color-4">가능</span>
                        </td>
                        <td className="text-center">신용카드</td>
                        <td className="text-center">공장반품</td>
                        <td className="text-center">
                          <span className="color-2">후입금결제</span>
                        </td>
                        <td className="text-end">200,000</td>
                      </tr>
                      <tr className="sum">
                        <td
                          className="text-center"
                          colSpan={5}
                          style={{ fontWeight: '600' }}
                        >
                          매출취소 금액
                        </td>
                        <td
                          className="text-end"
                          style={{
                            borderRight: '1px solid #AAAAAA',
                          }}
                        >
                          1,000,000
                        </td>
                        <td
                          className="text-center"
                          colSpan={4}
                          style={{
                            fontWeight: '600',
                            backgroundColor: '#E5F9ED',
                          }}
                        >
                          매입취소 금액
                        </td>
                        <td
                          className="text-end"
                          style={{
                            backgroundColor: '#E5F9ED',
                          }}
                        >
                          150,000
                        </td>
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
