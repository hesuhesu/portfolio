import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { FooterPublish } from './common/FooterPublish';

export const ProductApplyAllPublish4 = () => {
  return (
    <>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          <MenuPublish />
        </div>
        <div className="content_container">
          <HeaderPublish />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">상품관리 상세</h3>
              <div className="card mycard">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between">
                    <h3 className="card_heading">일괄적용</h3>
                  </div>

                  <div className="table_scroll mt-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '12.5%' }} />
                        <col style={{ width: '37.5%' }} />
                        <col style={{ width: '12.5%' }} />
                        <col />
                      </colgroup>
                      <tbody>
                        <tr>
                          <th>상품분류</th>
                          <td>ACC</td>
                          <th rowSpan={4}>대표이미지</th>
                          <td rowSpan={4}>
                            <img
                              src={
                                process.env.PUBLIC_URL +
                                '/assets/images/ex_img01.png'
                              }
                              alt=""
                            />
                          </td>
                        </tr>
                        <tr>
                          <th>제조사</th>
                          <td>기타</td>
                        </tr>
                        <tr>
                          <th>플랫폼</th>
                          <td>기타</td>
                        </tr>
                        <tr>
                          <th>상품명(한글명)</th>
                          <td>상품</td>
                        </tr>
                        <tr>
                          <th>H본부가</th>
                          <td>100,000원</td>
                          <th>PH지점가</th>
                          <td>100,000원(0%)</td>
                        </tr>
                        <tr>
                          <th>S지점가</th>
                          <td>100,000원(0%)</td>
                          <th>G지점가</th>
                          <td>100,000원(0%)</td>
                        </tr>
                        <tr>
                          <th>메디치지점가</th>
                          <td>100,000원(0%)</td>
                          <th>SP2지점가</th>
                          <td>100,000원(0%)</td>
                        </tr>
                        <tr>
                          <th>프로모션가</th>
                          <td>
                            100,000원(
                            <span className="t-red">-50%</span>)
                          </td>
                          <th>프로모션 여부</th>
                          <td>
                            <div className="d-flex align-items-center gap-10px">
                              <button
                                type="button"
                                className="btn btn_xs w-112px btn-light color-3 px-0 me-5px h-34px"
                              >
                                프로모션 적용
                              </button>
                              <div className="d-flex gap-20px">
                                <div className="form-check">
                                  <input
                                    className="form-check-input"
                                    type="radio"
                                    value=""
                                    id="promoRadio1"
                                    name="promoStatus"
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="promoRadio1"
                                  >
                                    프로모션
                                  </label>
                                </div>
                                <div className="form-check">
                                  <input
                                    className="form-check-input"
                                    type="radio"
                                    value=""
                                    id="promoRadio2"
                                    name="promoStatus"
                                    checked
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="promoRadio2"
                                  >
                                    종료
                                  </label>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>제조사 프로모션</th>
                          <td colSpan={2}>
                            100,000원(
                            <span className="t-red">-50%</span>)
                          </td>
                          <td></td>
                        </tr>
                        <tr>
                          <th className="py-2px">
                            제조사 프로모션
                            <br />
                            적용기간
                          </th>
                          <td>-</td>
                          <th>제조사 프로모션 여부</th>
                          <td>100,000원(0%)</td>
                        </tr>
                        <tr>
                          <th>자사상품 여부</th>
                          <td colSpan={2}>
                            <div className="d-flex gap-20px">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="ownProductRadio1"
                                  name="ownProduct"
                                  checked
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="ownProductRadio1"
                                >
                                  자사상품
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="ownProductRadio2"
                                  name="ownProduct"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="ownProductRadio2"
                                >
                                  자사상품 아님
                                </label>
                              </div>
                            </div>
                          </td>
                          <td></td>
                        </tr>
                        <tr>
                          <th>보조금 지원 여부</th>
                          <td>
                            <div className="d-flex gap-20px">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="subsidyRadio1"
                                  name="subsidy"
                                  checked
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="subsidyRadio1"
                                >
                                  지원
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="subsidyRadio2"
                                  name="subsidy"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="subsidyRadio2"
                                >
                                  미지원
                                </label>
                              </div>
                            </div>
                          </td>
                          <th>판매상태</th>
                          <td>
                            <div className="d-flex gap-20px">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="saleStatusRadio1"
                                  name="saleStatus"
                                  checked
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="saleStatusRadio1"
                                >
                                  판매중
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="saleStatusRadio2"
                                  name="saleStatus"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="saleStatusRadio2"
                                >
                                  단종
                                </label>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>표준코드</th>
                          <td></td>
                          <th>영세/과세</th>
                          <td>
                            <div className="d-flex gap-20px">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="taxRadio1"
                                  name="taxType"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="taxRadio1"
                                >
                                  영세
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="taxRadio2"
                                  name="taxType"
                                  checked
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="taxRadio2"
                                >
                                  과세
                                </label>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>추가 검색 키워드</th>
                          <td></td>
                          <th>등록일</th>
                          <td>2026.05.13</td>
                        </tr>
                        <tr>
                          <th>비고</th>
                          <td colSpan={3}></td>
                        </tr>
                        <tr>
                          <th>반품 가능 개월 수</th>
                          <td colSpan={3}>12개월</td>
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
