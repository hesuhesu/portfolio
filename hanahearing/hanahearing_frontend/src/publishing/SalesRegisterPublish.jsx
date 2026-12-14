import { FooterPublish } from './common/FooterPublish';
import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';

export const SalesRegisterPublish = () => {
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
            b_text2={'판매등록'}
          />
          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">판매 등록</h3>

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
                          <th>판매번호</th>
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
                            />
                          </td>
                        </tr>
                        <tr>
                          <th>상태</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control"
                              disabled
                            />
                          </td>
                          <th>휴대폰 번호</th>
                          <td className="px-5px">
                            <input
                              type="text"
                              className="form-control"
                              value={'010-1234-5678'}
                            />
                          </td>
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
                  <div className="d-flex align-items-start justify-content-between">
                    <h3 className="card_heading">상품목록</h3>
                    <button className="btn btn_xs w-80px btn-light color-3 px-0">
                      상품 추가
                    </button>
                  </div>
                  <div className="table_scroll mt-10px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '151px' }} />
                        <col style={{ width: '150px' }} />
                        <col style={{ width: '94px' }} />
                        <col />
                        <col style={{ width: '151px' }} />
                        <col style={{ width: '94px' }} />
                        <col style={{ width: '151px' }} />
                        <col style={{ width: '127px' }} />
                        <col style={{ width: '150px' }} />
                        <col style={{ width: '119px' }} />
                        <col style={{ width: '94px' }} />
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
                          <th>현재재고</th>
                          <th>삭제</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="text-center" colSpan={11}>
                            등록된 판매 내역이 없습니다.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="d-flex align-items-start justify-content-end mt-20px">
                    <div className="w-100 d-flex align-items-center justify-content-end">
                      <button
                        className="btn btn-primary color-3 w-90px btn_md"
                        disabled
                      >
                        결제
                      </button>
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
