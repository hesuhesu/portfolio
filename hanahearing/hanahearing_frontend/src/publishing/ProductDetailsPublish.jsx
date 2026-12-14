import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { FooterPublish } from './common/FooterPublish';

export const ProductDetailsPublish = () => {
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
              <h3 className="page_title mb-20px">상품정보 조회</h3>
              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between">
                    <h3 className="card_heading">기본정보</h3>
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
                          <th>
                            상품분류<span className="required">*</span>
                          </th>
                          <td>보청기 &gt; 스타키(일반) (분류1 &gt; 분류2)</td>
                          <th rowSpan={5}>대표이미지</th>
                          <td rowSpan={5}>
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
                          <th>
                            상품명<span className="required">*</span>
                          </th>
                          <td>Starkey 3 Series 110</td>
                        </tr>
                        <tr>
                          <th>
                            제조사(거래처)<span className="required">*</span>
                          </th>
                          <td>Starkey</td>
                        </tr>
                        <tr>
                          <th>상품코드</th>
                          <td>SK1029</td>
                        </tr>
                        <tr>
                          <th>
                            H본부가<span className="required">*</span>
                          </th>
                          <td>1,243,000원</td>
                        </tr>
                        <tr>
                          <th>
                            S지점가<span className="required">*</span>
                          </th>
                          <td>2,300,000원</td>
                          <th>
                            G지점가<span className="required">*</span>
                          </th>
                          <td>100%</td>
                        </tr>
                        <tr>
                          <th>
                            SP1지점가<span className="required">*</span>
                          </th>
                          <td>2,000,000원</td>
                          <th>
                            SP2지점가<span className="required">*</span>
                          </th>
                          <td>43,000원</td>
                        </tr>
                        <tr>
                          <th>
                            프로모션가<span className="required">*</span>
                          </th>
                          <td>1,800,000원</td>
                          <td className="border-0">
                            <div className="d-flex gap-20px">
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
                                  프로모션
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
                                  종료
                                </label>
                              </div>
                            </div>
                          </td>
                          <td>43,000원</td>
                        </tr>
                        <tr>
                          <th>상품 마진율</th>
                          <td></td>
                          <th>상품 마진액</th>
                          <td></td>
                        </tr>
                        <tr>
                          <th>자사상품여부</th>
                          <td>
                            <div className="d-flex gap-20px">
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
                                  자사상품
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
                                  자사상품 아님
                                </label>
                              </div>
                            </div>
                          </td>
                          <th>
                            판매상태<span className="required">*</span>
                          </th>
                          <td>
                            <div className="d-flex gap-20px">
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
                                  프로모션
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
                                  종료
                                </label>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th></th>
                          <td></td>
                          <th>영세/과세</th>
                          <td>
                            <div className="d-flex gap-20px">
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
                                  영세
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
                                  과세
                                </label>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>비고</th>
                          <td colSpan={2}>해당없음</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="card mycard mb-20px">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between">
                    <h3 className="card_heading">상세정보</h3>
                  </div>

                  <div className="table_scroll mt-20px">
                    <table className="table table-bordered my_table">
                      <colgroup>
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '20.83%' }} />
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '20.83%' }} />
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '20.83%' }} />
                      </colgroup>
                      <tbody>
                        <tr>
                          <th>상품 표준명</th>
                          <td>Starkey 3 Series 110</td>
                          <th>상품단위</th>
                          <td>g</td>
                          <th>보증 기간</th>
                          <td></td>
                        </tr>
                        <tr>
                          <th>형태</th>
                          <td></td>
                          <th>종류</th>
                          <td></td>
                          <th>충전 타입</th>
                          <td></td>
                        </tr>
                        <tr>
                          <th>출력</th>
                          <td></td>
                          <th>등록일</th>
                          <td>2023.05.30</td>
                          <th>배터리 종류</th>
                          <td></td>
                        </tr>
                        <tr className="h-83px">
                          <th>상품 설명</th>
                          <td colSpan={5}>
                            It is the first All-in-One splicer and controller in
                            the industry, which greatly simplifies system
                            integration. With the leading image processing
                            technology in the industry, H series can give you an
                            astonishing visual effect, truly making it the
                            perfect solution for fine-pitch LED applications
                          </td>
                        </tr>
                        <tr>
                          <th>상세스펙</th>
                          <td className="py-10px" colSpan={5}>
                            <table className="table table-bordered my_table">
                              <colgroup>
                                <col style={{ width: '15.62%' }} />
                                <col style={{ width: '23.04%' }} />
                                <col style={{ width: '23.04%' }} />
                                <col style={{ width: '23.04%' }} />
                                <col />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th></th>
                                  <th>H2</th>
                                  <th>H2</th>
                                  <th>H2</th>
                                  <th>H2</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <th className="text-center">Chassis</th>
                                  <td>2RU</td>
                                  <td>5RU</td>
                                  <td>9RU</td>
                                  <td>15RU</td>
                                </tr>
                                <tr>
                                  <th className="text-center">Chassis</th>
                                  <td>2RU</td>
                                  <td>5RU</td>
                                  <td>9RU</td>
                                  <td>15RU</td>
                                </tr>
                              </tbody>
                            </table>
                          </td>
                        </tr>
                        <tr>
                          <th>
                            메뉴얼/카달로그/펌웨어/
                            <br />
                            실행(설치)파일/등록필증
                          </th>
                          <td className="py-10px" colSpan={5}>
                            <table className="table table-bordered my_table">
                              <colgroup>
                                <col style={{ width: '15.62%' }} />
                                <col style={{ width: '53.5%' }} />
                                <col style={{ width: '23.04%' }} />
                                <col />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th>구분</th>
                                  <th>내용</th>
                                  <th>첨부파일</th>
                                  <th>날짜</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>[매뉴얼]</td>
                                  <td>H5 Video Wall Splicer 매뉴얼</td>
                                  <td>
                                    <a className="nav-link">manual.pdf</a>
                                  </td>
                                  <td>2022.06.11</td>
                                </tr>
                                <tr>
                                  <td>[등록필증]</td>
                                  <td>방송통신 기자재등의 적합등록 필증</td>
                                  <td>
                                    <a className="nav-link">H5_KC_EMC.png</a>
                                  </td>
                                  <td>2022.06.11</td>
                                </tr>
                                <tr>
                                  <td>[실행(설치)파일]</td>
                                  <td>Xxx 실행 파일</td>
                                  <td>
                                    <a className="nav-link">install.exe</a>
                                  </td>
                                  <td>2022.06.11</td>
                                </tr>
                              </tbody>
                            </table>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <button className="btn btn-light btn_md w-90px mb-20px">
                목록
              </button>

              <div className="row">
                <div className="col-6">
                  <div className="card mycard">
                    <div className="card-body">
                      <div className="d-flex align-items-start justify-content-between mb-20px">
                        <h3 className="card_heading">입고 현황</h3>
                      </div>
                      <div className="table_stats">
                        검색 결과 <span>18</span>건
                      </div>
                      <div className="table_scroll mb-20px">
                        <table className="table table-bordered my_table mw-unset">
                          <colgroup>
                            <col style={{ width: '25%' }} />
                            <col style={{ width: '25%' }} />
                            <col style={{ width: '25%' }} />
                            <col style={{ width: '25%' }} />
                          </colgroup>
                          <thead>
                            <tr>
                              <th>시리얼번호</th>
                              <th>입고일</th>
                              <th>상태</th>
                              <th>제조사</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[0, 1, 2, 3, 4].map(() => (
                              <tr>
                                <td className="text-center">112131</td>
                                <td className="text-center">2024.01.31</td>
                                <td className="text-center">입고 완료</td>
                                <td className="text-center">Starkey</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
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
                  </div>
                </div>
                <div className="col-6">
                  <div className="card mycard">
                    <div className="card-body">
                      <div className="d-flex align-items-start justify-content-between mb-20px">
                        <h3 className="card_heading">판매 현황</h3>
                      </div>
                      <div className="table_stats">
                        검색 결과 <span>18</span>건
                      </div>
                      <div className="table_scroll mb-20px">
                        <table className="table table-bordered my_table mw-unset">
                          <colgroup>
                            <col style={{ width: '25%' }} />
                            <col style={{ width: '25%' }} />
                            <col style={{ width: '25%' }} />
                            <col style={{ width: '25%' }} />
                          </colgroup>
                          <thead>
                            <tr>
                              <th>시리얼번호</th>
                              <th>판매일</th>
                              <th>상태</th>
                              <th>고객명</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[0, 1, 2, 3, 4].map(() => (
                              <tr>
                                <td className="text-center">112131</td>
                                <td className="text-center">2024.01.31</td>
                                <td className="text-center">판매 완료</td>
                                <td className="text-center">김순자</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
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
