import { useState } from 'react';
import CustomSelectPublish from '../../common/components/selectbox/CustomSelectPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import DateRangePicker from '../../common/components/datepicker/DateRangePicker';
const VendorsDetailPublish = () => {
  const [activeTab, setActiveTab] = useState<
    'tab1' | 'tab2' | 'tab3' | 'tab4' | 'tab5'
  >('tab2');

  return (
    <>
      <h3 className='title mb-26px'>업체관리</h3>

      <div
        className='g-20px'
        style={{
          display: 'grid',
          gridTemplateColumns:
            'minmax(250px, min(340px, 21.5%)) minmax(0, 1fr)',
        }}
      >
        <section className='contents_sec h-stretch'>
          <div className='contents_header'>
            <p className='c_header_title'>업체 목록</p>
            <TotalBtnPublish btnText='+ 등록' className='color1 plr-12px' />
          </div>
          <div className='contents_sec_main pd-0px'>
            <div className='flex_row_center g-8px pd-20px'>
              <article className='filter_contents_wrap w-100 pr-12px'>
                <div className='select-label'>
                  <span>검색어</span>
                </div>
                <input
                  type='text'
                  className='my_input'
                  placeholder='업체명/코드/담당자'
                />
              </article>
              <TotalBtnPublish btnText='검색' className='color2 search' />
            </div>
            <ul className='vendors_list scroll maxh-815px'>
              <li className='vendors_item active'>
                <div className='flex_col g-6px'>
                  <b className='f-700'>삼성전자</b>
                  <p className='f-12px lh-140 t-grey'>이수민 · 124-81-00998</p>
                </div>
                <span className='t-right f-14px lh-140 t-grey'>SEC</span>
              </li>
              <li className='vendors_item'>
                <div className='flex_col g-6px'>
                  <b className='f-700'>LG전자</b>
                  <p className='f-12px lh-140 t-grey'>김현 · 107-86-14075</p>
                </div>
                <span className='t-right f-14px lh-140 t-grey'>LGE</span>
              </li>
            </ul>
          </div>
        </section>

        <section className='contents_sec'>
          <div className='contents_header ptb-17px'>
            <div className='flex_row_center g-14px'>
              <img
                alt='회사 icon'
                src={`${import.meta.env.VITE_BASE_URL}/assets/icons/ico_build.svg`}
                width={39}
                height={39}
              />
              <div className='flex_col g-6px'>
                <div className='flex_row_center g-10px'>
                  <b className='f-700'>LG전자</b>
                  <span className='status lightgrey'>LGE</span>
                </div>
                <div className='flex_row_center g-20px'>
                  <span className='f-12px lh-140 t-grey'>
                    사업자번호 · <span className='f-12px'>107-86-14075</span>
                  </span>
                  <span className='f-12px lh-140 t-grey'>
                    담당자 · <span className='f-12px'>김현</span>
                  </span>
                  <span className='f-12px lh-140 t-grey'>
                    연락처 · <span className='f-12px'>02-2222-3333</span>
                  </span>
                  <span className='f-12px lh-140 t-grey'>
                    이메일 · <span className='f-12px'>hyun@lge.co.kr</span>
                  </span>
                </div>
              </div>
            </div>
            <div className='flex_row_center g-10px'>
              <TotalBtnPublish btnText='수정' className='grey1' />
              <TotalBtnPublish btnText='삭제' className='red' />
            </div>
          </div>
          <div className='contents_sec_main plr-0px pt-15px'>
            <div className='menu_tab_btn_wrap mb-20px'>
              <button
                className={`tab-btn ${activeTab === 'tab1' ? 'active' : ''}`}
                onClick={() => setActiveTab('tab1')}
              >
                템플릿 관리
              </button>
              <button
                className={`tab-btn ${activeTab === 'tab2' ? 'active' : ''}`}
                onClick={() => setActiveTab('tab2')}
              >
                파트마스터 관리
              </button>
              <button
                className={`tab-btn ${activeTab === 'tab3' ? 'active' : ''}`}
                onClick={() => setActiveTab('tab3')}
              >
                특이사항 관리
              </button>
              <button
                className={`tab-btn ${activeTab === 'tab4' ? 'active' : ''}`}
                onClick={() => setActiveTab('tab4')}
              >
                요청사항 관리
              </button>
              <button
                className={`tab-btn ${activeTab === 'tab5' ? 'active' : ''}`}
                onClick={() => setActiveTab('tab5')}
              >
                룰 관리
              </button>
            </div>
            <div className='plr-20px'>
              {/* 템플릿 관리 Tab */}
              {activeTab === 'tab1' && <></>}

              {/* 파트마스터 관리 Tab */}
              {activeTab === 'tab2' && (
                <>
                  <section className='filter_sec mb-20px'>
                    <CustomSelectPublish
                      options={[{ value: 'option1', label: '전체' }]}
                      defaultValue='option1'
                      className='w-160px'
                      selectLabel='상태'
                    />
                    <article className='filter_contents_wrap'>
                      <div className='select-label'>
                        <span>검색어</span>
                      </div>
                      <input
                        type='text'
                        className='my_input w-240px'
                        placeholder='품번/품명/HS/비고'
                      />
                    </article>
                    <TotalBtnPublish btnText='검색' className='color2 search' />
                  </section>

                  <section className='contents_sec border'>
                    <div className='contents_header'>
                      <p className='c_header_title'>품목 상세</p>
                      <div className='flex_row_center g-10px'>
                        <TotalBtnPublish
                          btnText='엑셀 업로드'
                          className='line upload plr-12px'
                        />
                        <TotalBtnPublish
                          btnText='+ Part 등록'
                          className='color1 plr-12px'
                        />
                        <TotalBtnPublish btnText='삭제' className='red' />
                      </div>
                    </div>
                    <div className='contents_sec_main'>
                      <div className='table_wrap table_border'>
                        <table className='my_table col_table'>
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>품번</th>
                              <td>61-422138-00</td>
                            </tr>
                            <tr>
                              <th>품명</th>
                              <td>CNTRLR,DIOC 0,TOP PLATE,AMP-DS</td>
                            </tr>
                            <tr>
                              <th>HS</th>
                              <td>8537.10.5090</td>
                            </tr>
                            <tr>
                              <th>상태</th>
                              <td>
                                <span className='status dot green'>활성</span>
                              </td>
                            </tr>
                            <tr>
                              <th>비고</th>
                              <td>전자제어장치 상판</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div className='flex_row_between_center mt-20px'>
                        <TotalBtnPublish btnText='목록' className='line2' />
                        <div className='flex_row_center g-10px'>
                          <TotalBtnPublish
                            btnText='취소'
                            className='lightgrey'
                          />
                          <TotalBtnPublish btnText='수정' className='grey1' />
                        </div>
                      </div>
                    </div>
                  </section>
                </>
              )}

              {/* 특이사항 관리 Tab */}
              {activeTab === 'tab3' && (
                <>
                  <section className='filter_sec mb-20px'>
                    <CustomSelectPublish
                      options={[{ value: 'option1', label: '1개월' }]}
                      defaultValue='option1'
                      className='w-160px'
                      selectLabel='기간'
                    />
                    <DateRangePicker />
                    <article className='filter_contents_wrap'>
                      <div className='select-label'>
                        <span>검색어</span>
                      </div>
                      <input
                        type='text'
                        className='my_input w-240px'
                        placeholder='내용/INV/작성자'
                      />
                    </article>
                    <TotalBtnPublish btnText='검색' className='color2 search' />
                  </section>

                  <section className='contents_sec border'>
                    <div className='contents_header'>
                      <p className='c_header_title'>판단로그 상세</p>
                      <TotalBtnPublish btnText='삭제' className='red' />
                    </div>
                    <div className='contents_sec_main'>
                      <div className='table_wrap table_border'>
                        <table className='my_table col_table'>
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>판단로그 ID</th>
                              <td>SP-2026-001</td>
                            </tr>
                            <tr>
                              <th>관련 INV</th>
                              <td>INV-2026-0420-018</td>
                            </tr>
                            <tr>
                              <th>작성자</th>
                              <td>이수민</td>
                            </tr>
                            <tr>
                              <th>작성일</th>
                              <td>2026-04-22</td>
                            </tr>
                            <tr>
                              <th>내용</th>
                              <td>
                                Invoice Line 합계와 시스템 산출 금액 확인 완료
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div className='flex_row_between_center mt-20px'>
                        <TotalBtnPublish btnText='목록' className='line2' />
                        <div className='flex_row_center g-10px'>
                          <TotalBtnPublish
                            btnText='취소'
                            className='lightgrey'
                          />
                          <TotalBtnPublish btnText='수정' className='grey1' />
                        </div>
                      </div>
                    </div>
                  </section>
                </>
              )}

              {/* 요청사항 관리 Tab */}
              {activeTab === 'tab4' && (
                <>
                  <section className='filter_sec mb-20px'>
                    <CustomSelectPublish
                      options={[{ value: 'option1', label: '1개월' }]}
                      defaultValue='option1'
                      className='w-160px'
                      selectLabel='기간'
                    />
                    <DateRangePicker />
                    <article className='filter_contents_wrap'>
                      <div className='select-label'>
                        <span>검색어</span>
                      </div>
                      <input
                        type='text'
                        className='my_input w-240px'
                        placeholder='제목/작성자/내용'
                      />
                    </article>
                    <TotalBtnPublish btnText='검색' className='color2 search' />
                  </section>

                  <section className='contents_sec border'>
                    <div className='contents_header'>
                      <p className='c_header_title'>업체 요청사항 상세</p>
                      <TotalBtnPublish btnText='삭제' className='red' />
                    </div>
                    <div className='contents_sec_main'>
                      <div className='table_wrap table_border'>
                        <table className='my_table col_table'>
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>지시사항 ID</th>
                              <td>SP-2026-001</td>
                            </tr>
                            <tr>
                              <th>작성자</th>
                              <td>이수민</td>
                            </tr>
                            <tr>
                              <th>작성일</th>
                              <td>2026-04-22</td>
                            </tr>
                            <tr>
                              <th>제목</th>
                              <td>원산지 표기 통일 요청</td>
                            </tr>
                            <tr>
                              <th>내용</th>
                              <td>
                                원산지 표기 형식을 국가 코드 기준으로 통일하도록
                                요청했습니다.
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div className='flex_row_between_center mt-20px'>
                        <TotalBtnPublish btnText='목록' className='line2' />
                        <div className='flex_row_center g-10px'>
                          <TotalBtnPublish
                            btnText='취소'
                            className='lightgrey'
                          />
                          <TotalBtnPublish btnText='수정' className='grey1' />
                        </div>
                      </div>
                    </div>
                  </section>
                </>
              )}

              {/* 룰 관리 Tab */}
              {activeTab === 'tab5' && (
                <>
                  <section className='filter_sec mb-20px'>
                    <CustomSelectPublish
                      options={[{ value: 'option1', label: '1개월' }]}
                      defaultValue='option1'
                      className='w-160px'
                      selectLabel='기간'
                    />
                    <DateRangePicker />
                    <article className='filter_contents_wrap'>
                      <div className='select-label'>
                        <span>검색어</span>
                      </div>
                      <input
                        type='text'
                        className='my_input w-240px'
                        placeholder='제목/작성자/내용'
                      />
                    </article>
                    <TotalBtnPublish btnText='검색' className='color2 search' />
                  </section>

                  <section className='contents_sec border'>
                    <div className='contents_header'>
                      <p className='c_header_title'>룰 상세</p>
                      <TotalBtnPublish btnText='삭제' className='red' />
                    </div>
                    <div className='contents_sec_main'>
                      <div className='table_wrap table_border'>
                        <table className='my_table col_table'>
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>Rule ID</th>
                              <td>comm_Rule_1</td>
                            </tr>
                            <tr>
                              <th>Risk Score</th>
                              <td>1</td>
                            </tr>
                            <tr>
                              <th>Condition</th>
                              <td>B/L - PL CT 수량 일치 여부 확인</td>
                            </tr>
                            <tr>
                              <th>Weight</th>
                              <td>0</td>
                            </tr>
                            <tr>
                              <th>상세</th>
                              <td>인보이스 누락 여부 확인</td>
                            </tr>
                            <tr>
                              <th>목적</th>
                              <td>인보이스 누락 여부 확인</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      {/* 공통 룰의 경우에만 해당 문구 출력 */}
                      <p className='grey_guide mt-20px'>공통 룰 · 수정 불가</p>

                      <div className='flex_row_between_center mt-20px'>
                        <TotalBtnPublish btnText='목록' className='line2' />
                        <div className='flex_row_center g-10px'>
                          <TotalBtnPublish
                            btnText='취소'
                            className='lightgrey'
                          />
                          <TotalBtnPublish btnText='수정' className='grey1' />
                        </div>
                      </div>
                    </div>
                  </section>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default VendorsDetailPublish;
