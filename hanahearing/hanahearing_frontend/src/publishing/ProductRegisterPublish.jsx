import { HeaderPublish } from './common/HeaderPublish';
import { MenuPublish } from './common/MenuPublish';
import { FooterPublish } from './common/FooterPublish';

export const ProductRegisterPublish = () => {
  return (
    <>
      <div className="page_wrapper">
        <div className="menu_container">
          <div className="menu_logo_container"></div>
          <MenuPublish />
        </div>
        <div className="content_container">
          <HeaderPublish breadcrumb={true} location={false} />

          <div className="content_wrapper">
            <div className="content_body">
              <h3 className="page_title mb-20px">상품정보 등록</h3>

              <div className="card mycard">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between mb-20px">
                    <h3 class="card_heading">기본정보</h3>
                  </div>

                  <div className="table_scroll">
                    <table className="table table-bordered my_table table_detail">
                      <colgroup>
                        <col style={{ width: '200px' }} />
                        <col style={{ width: '37.5%' }} />
                        <col style={{ width: '200px' }} />
                        <col />
                      </colgroup>
                      <tbody>
                        <tr>
                          <th>
                            상품분류<span className="required">*</span>
                          </th>
                          <td className="px-6px">
                            <div className="d-flex align-items-center">
                              <select className="form-select w-135px">
                                <option>보청기</option>
                              </select>
                              <select className="form-select w-135px ms-5px">
                                <option>스타키(일반)</option>
                              </select>
                            </div>
                          </td>
                          <th rowSpan={5}>대표이미지</th>
                          <td className="px-6px" rowSpan={5}>
                            <div className="file_upload_area">
                              <img
                                className="mb-10px"
                                src={
                                  process.env.PUBLIC_URL +
                                  '/assets/icons/icon_file.png'
                                }
                                alt=""
                              />
                              <div>
                                첨부할 파일을 끌어다 놓거나
                                <br />
                                <span>찾아보기</span>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>
                            상품명<span className="required">*</span>
                          </th>
                          <td className="px-6px">Starkey 3 Series 110</td>
                        </tr>
                        <tr>
                          <th>
                            제조사(거래처)<span className="required">*</span>
                          </th>
                          <td className="px-6px">
                            <select className="form-select w-300px">
                              <option>Starkey</option>
                            </select>
                          </td>
                        </tr>
                        <tr>
                          <th>상품코드</th>
                          <td className="px-6px">
                            <input
                              type="text"
                              className="form-control w-300px"
                              value={'SK1029'}
                            />
                          </td>
                        </tr>
                        <tr>
                          <th>
                            H본부가<span className="required">*</span>
                          </th>
                          <td className="px-6px">
                            <div className="d-flex align-items-center">
                              <input
                                type="text"
                                className="form-control w-300px me-5px"
                                value={'1,243,000'}
                              />
                              원
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>
                            S지점가<span className="required">*</span>
                          </th>
                          <td className="px-6px">
                            <div className="d-flex align-items-center">
                              <input
                                type="text"
                                className="form-control w-300px me-5px"
                                value={'2,300,000'}
                              />
                              원
                            </div>
                          </td>
                          <th>
                            G지점가<span className="required">*</span>
                          </th>
                          <td className="px-6px">
                            <div className="d-flex align-items-center">
                              <input
                                type="text"
                                className="form-control w-300px me-5px"
                                value={'1,400,000'}
                              />
                              원
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>
                            SP1지점가<span className="required">*</span>
                          </th>
                          <td className="px-6px">
                            <div className="d-flex align-items-center">
                              <input
                                type="text"
                                className="form-control w-300px me-5px"
                                value={'1,800,000'}
                              />
                              원
                            </div>
                          </td>
                          <th>
                            SP2지점가<span className="required">*</span>
                          </th>
                          <td className="px-6px">
                            <div className="d-flex align-items-center">
                              <input
                                type="text"
                                className="form-control w-300px me-5px"
                                value={'1,300,000'}
                              />
                              원
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>
                            프로모션가<span className="required">*</span>
                          </th>
                          <td className="border-0 px-6px">
                            <div className="d-flex align-items-center">
                              <input
                                type="text"
                                className="form-control w-300px me-5px"
                                value={'1,800,000'}
                              />
                              원
                            </div>
                          </td>
                          <td colSpan={2} className="border-0 px-6px">
                            <div className="d-flex gap-18px">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexCheckDefault1"
                                  checked
                                  disabled
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckDefault1"
                                >
                                  프로모션
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexCheckChecked2"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckChecked2"
                                >
                                  종료
                                </label>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>상품마진율</th>
                          <td className="px-6px">
                            <div className="d-flex align-items-center">
                              <input
                                type="text"
                                className="form-control w-300px me-5px"
                                value={'100'}
                              />
                              %
                            </div>
                          </td>
                          <th>상품 마진액</th>
                          <td className="px-6px">
                            <div className="d-flex align-items-center">
                              <input
                                type="text"
                                className="form-control w-300px me-5px"
                                value={'100'}
                              />
                              %
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>자사상품여부</th>
                          <td className="px-6px">
                            <div className="d-flex gap-18px">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexCheckDefault3"
                                  checked
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckDefault3"
                                >
                                  자사상품
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexCheckChecked4"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckChecked4"
                                >
                                  자사상품 아님
                                </label>
                              </div>
                            </div>
                          </td>
                          <th>
                            판매상태<span className="required">*</span>
                          </th>
                          <td className="px-6px">
                            <div className="d-flex gap-18px">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexCheckDefault5"
                                  checked
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckDefault5"
                                >
                                  판매 중
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexCheckChecked6"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckChecked6"
                                >
                                  단종
                                </label>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th></th>
                          <td></td>
                          <th>영세/과세</th>
                          <td className="px-6px">
                            <div className="d-flex gap-18px">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexCheckDefault5"
                                  checked
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckDefault5"
                                >
                                  영세
                                </label>
                              </div>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="radio"
                                  value=""
                                  id="flexCheckChecked6"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="flexCheckChecked6"
                                >
                                  영세
                                </label>
                              </div>
                            </div>
                          </td>
                        </tr>

                        <tr>
                          <th>비고</th>
                          <td className="px-6px" colSpan={3}>
                            <input
                              type="text"
                              className="form-control w-100"
                              value={''}
                            />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="card mycard mt-18px">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between mb-20px">
                    <h3 class="card_heading">상세정보</h3>
                  </div>

                  <div className="table_scroll mb-25px">
                    <table className="table table-bordered my_table table_detail">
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
                          <td className="px-6px">
                            <input type="text" className="form-control" />
                          </td>
                          <th>상품단위</th>
                          <td className="px-6px">
                            <select className="form-select">
                              <option>g</option>
                            </select>
                          </td>
                          <th>보증 기간</th>
                          <td className="px-6px">
                            <input type="text" className="form-control" />
                          </td>
                        </tr>
                        <tr>
                          <th>형태</th>
                          <td className="px-6px">
                            <select className="form-select">
                              <option></option>
                            </select>
                          </td>
                          <th>종류</th>
                          <td className="px-6px">
                            <select className="form-select">
                              <option>귓속형</option>
                            </select>
                          </td>
                          <th>충전 타입</th>
                          <td className="px-6px">
                            <select className="form-select">
                              <option></option>
                            </select>
                          </td>
                        </tr>
                        <tr>
                          <th>출력</th>
                          <td className="px-6px">
                            <select className="form-select">
                              <option></option>
                            </select>
                          </td>
                          <th>등록일</th>
                          <td>2023.05.30</td>
                          <th>배터리 종류</th>
                          <td className="px-6px">
                            <input type="text" className="form-control" />
                          </td>
                        </tr>
                        <tr className="h-83px">
                          <th>상품 설명</th>
                          <td colSpan={3} className="px-6px"></td>
                        </tr>
                        <tr className="h-150px">
                          <th>상세스펙</th>
                          <td colSpan={5} className="px-6px"></td>
                        </tr>
                        <tr className="h-190px">
                          <th>
                            메뉴얼/카달로그/펌웨어/
                            <br />
                            실행(설치)파일/등록필증
                          </th>
                          <td
                            colSpan={5}
                            className="px-6px"
                            style={{ verticalAlign: 'top' }}
                          >
                            <div className="table_scroll mt-10px mt-10px">
                              <table className="table table-bordered my_table m-0">
                                <colgroup>
                                  <col style={{ width: '14.5%' }} />
                                  <col style={{ width: '49.6%' }} />
                                  <col style={{ width: '21.37%' }} />
                                  <col />
                                </colgroup>
                                <thead>
                                  <tr>
                                    <th>구분</th>
                                    <th>내용</th>
                                    <th>첨부파일</th>
                                    <th>추가</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td className="px-6px">
                                      <select className="form-select">
                                        <option>[매뉴얼]</option>
                                      </select>
                                    </td>
                                    <td className="px-6px">
                                      <input
                                        type="text"
                                        className="form-control"
                                        value={'H5 Video Wall Splicer 매뉴얼'}
                                      />
                                    </td>
                                    <td className="px-6px">
                                      <div className="d-flex align-items-center">
                                        <input
                                          type="text"
                                          className="form-control"
                                        />
                                        <button className="btn btn-light color-2 w-80px btn_xs ms-5px">
                                          파일첨부
                                        </button>
                                      </div>
                                    </td>
                                    <td className="text-center">
                                      <button className="btn btn-light color-3 w-54px btn_xs m-auto">
                                        추가
                                      </button>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="px-6px">
                                      <select className="form-select">
                                        <option>[등록필증]</option>
                                      </select>
                                    </td>
                                    <td className="px-6px">
                                      <input
                                        type="text"
                                        className="form-control"
                                        value={
                                          '방송통신 기자재등의 적합등록 필증'
                                        }
                                      />
                                    </td>
                                    <td className="px-6px">
                                      <div className="d-flex align-items-center">
                                        <input
                                          type="text"
                                          className="form-control"
                                        />
                                        <button className="btn btn-light color-2 w-80px btn_xs ms-5px">
                                          파일첨부
                                        </button>
                                      </div>
                                    </td>
                                    <td className="text-center">
                                      <button className="btn btn-light color-3 w-54px btn_xs m-auto">
                                        추가
                                      </button>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="px-6px">
                                      <select className="form-select">
                                        <option>[실행(설치)파일]</option>
                                      </select>
                                    </td>
                                    <td className="px-6px">
                                      <input
                                        type="text"
                                        className="form-control"
                                        value={'Xxx 실행 파일'}
                                      />
                                    </td>
                                    <td className="px-6px">
                                      <div className="d-flex align-items-center">
                                        <input
                                          type="text"
                                          className="form-control"
                                        />
                                        <button className="btn btn-light color-2 w-80px btn_xs ms-5px">
                                          파일첨부
                                        </button>
                                      </div>
                                    </td>
                                    <td className="text-center">
                                      <button className="btn btn-light color-3 w-54px btn_xs m-auto">
                                        추가
                                      </button>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="row">
                    <div className="col-12 d-flex align-items-center justify-content-end">
                      <button className="btn btn-primary color-3 w-90px btn_md">
                        저장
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
