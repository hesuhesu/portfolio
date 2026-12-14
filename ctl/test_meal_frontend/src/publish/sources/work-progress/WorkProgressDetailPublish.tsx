import { useState } from 'react';

const WorkProgressDetailPublish = () => {
  const [activeTab, setActiveTab] = useState<'tab1' | 'tab2' | 'tab3' | 'tab4'>(
    'tab1',
  );

  const [sort, setSort] = useState<'up' | 'down' | ''>('');

  const toggleSort = () => {
    setSort((prev) => (prev === '' ? 'up' : prev === 'up' ? 'down' : ''));
  };

  return (
    <>
      <h3 className='title back mb-26px'>
        <button className='back_btn' aria-label='목록으로 돌아가기' />
        건별 업무 진행 현황
      </h3>

      <section className='contents_sec mb-20px'>
        <div className='contents_sec_main'>
          <div className='flex_row_between flex_wrap g-10px'>
            <div className='flex_col'>
              <span className='f-500 f-12px t-grey2 mb-10px'>관리 번호</span>
              <div className='flex_row_center g-16px mb-8px'>
                <b className='f-700 f-24px'>INV-2026-04-0142</b>
                <div className='badge red'>D3 관리자 승인</div>
              </div>
              <div className='flex_row_center g-6px'>
                <span className='f-12px t-grey2'>B/L MOLU2603140025</span>
                <div className='col_divider f-12px'>|</div>
                <span className='f-12px t-grey2'>수입자 삼성전자(주)</span>
                <div className='col_divider f-12px'>|</div>
                <span className='f-12px t-grey2'>검증일 2026-04-06 09:30</span>
              </div>
            </div>

            <div className='flex_row g-16px flex-1 justify_end'>
              <article className='card blue maxw-220px'>
                <div className='card_title icon2 mb-8px'>Risk Score</div>
                <p className='card_count'>
                  <b>92.5</b>점
                  <span className='f-500 f-10px t-ab ml-10px'>
                    등급 점수 합
                  </span>
                </p>
              </article>
              <article className='card green maxw-220px'>
                <div className='card_title icon2 mb-8px'>가중 합산</div>
                <p className='card_count'>
                  <b>82.0</b>점
                  <span className='f-500 f-10px t-ab ml-10px'>
                    Score × Weight
                  </span>
                </p>
              </article>
              <article className='card red maxw-220px'>
                <div className='card_title mb-8px'>등급</div>
                <p className='card_count'>
                  <b>D3</b>
                  <span className='f-500 f-10px t-ab ml-8px'>
                    관리자 승인 필요
                  </span>
                </p>
              </article>
            </div>
          </div>

          <div className='alert_red g-12px mt-20px'>
            <span className='alert_text'>4개 항목 불일치 검출</span>
            <div className='flex_row_center_wrap g-8px'>
              <span className='item_wh'>R-01 HS코드</span>
              <span className='item_wh'>R-02 금액</span>
              <span className='item_wh'>R-05 수량</span>
              <span className='item_wh'>R-08 Part Master량</span>
            </div>
          </div>
        </div>
      </section>

      <div className='grid_2_wrap g-20px'>
        <section className='contents_sec'>
          <div className='contents_header'>
            <p className='c_header_title'>Rule별 판정 결과</p>
          </div>
          <div className='contents_sec_main'>
            <div className='table_wrap table_border maxh-490px mb-20px'>
              <table className='my_table'>
                <colgroup>
                  <col style={{ width: '13.3%' }} />
                  <col style={{ width: '47%' }} />
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '13.3%' }} />
                  <col style={{ width: '13.3%' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th onClick={toggleSort}>
                      Rule
                      <div className={sort ? `sort ${sort}` : 'sort'} />
                    </th>
                    <th onClick={toggleSort}>
                      검증 조건
                      <div className={sort ? `sort ${sort}` : 'sort'} />
                    </th>
                    <th onClick={toggleSort}>
                      판정
                      <div className={sort ? `sort ${sort}` : 'sort'} />
                    </th>
                    <th onClick={toggleSort}>
                      score
                      <div className={sort ? `sort ${sort}` : 'sort'} />
                    </th>
                    <th onClick={toggleSort}>
                      가중치
                      <div className={sort ? `sort ${sort}` : 'sort'} />
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: 10 }).map((_, i) => (
                    <tr key={i}>
                      <td>R-{i + 1}</td>
                      <td className='t-left ptb-10px'>
                        이전 단가 대비 +10% 초과
                        <p className='f-12px t-555 lh-140 mt-2px'>
                          INV Unit Price vs DR Unit Price 비교
                        </p>
                      </td>
                      <td>
                        {i % 2 === 0 && (
                          <span className='status dot green'>정상</span>
                        )}
                        {i % 2 === 1 && (
                          <span className='status dot red2'>오류</span>
                        )}
                      </td>
                      <td className='t-right'>15</td>
                      <td className='t-right'>0</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className='table_total_result'>
              <span className='t_total_text'>
                Risk score 합계<b>70</b>
              </span>
              <span className='t_total_text'>
                가중 합산<b>80</b>
              </span>
            </div>
          </div>
        </section>

        <section className='contents_sec'>
          <div className='contents_header'>
            <p className='c_header_title'>원본 데이터 비교</p>
          </div>
          <div className='contents_sec_main plr-0px pt-15px'>
            <div className='menu_tab_btn_wrap mb-20px'>
              <button
                className={`tab-btn ${activeTab === 'tab1' ? 'active' : ''}`}
                onClick={() => setActiveTab('tab1')}
              >
                INV ↔ DR
              </button>
              <button
                className={`tab-btn ${activeTab === 'tab2' ? 'active' : ''}`}
                onClick={() => setActiveTab('tab2')}
              >
                B/L ↔ P/L
              </button>
              <button
                className={`tab-btn ${activeTab === 'tab3' ? 'active' : ''}`}
                onClick={() => setActiveTab('tab3')}
              >
                INV 내부
              </button>
              <button
                className={`tab-btn ${activeTab === 'tab4' ? 'active' : ''}`}
                onClick={() => setActiveTab('tab4')}
              >
                Part 검증
              </button>
            </div>

            <div className='plr-20px'>
              {/* INV ↔ DR tab */}
              {activeTab === 'tab1' && (
                <>
                  <div className='table_wrap table_border'>
                    <table className='my_table'>
                      <colgroup>
                        <col style={{ width: '18%' }} />
                        <col style={{ width: '95px' }} />
                        <col style={{ width: '34%' }} />
                        <col style={{ width: '34%' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th onClick={toggleSort}>
                            항목
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                          <th onClick={toggleSort}>
                            결과
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                          <th onClick={toggleSort}>
                            Invoice (OCR)
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                          <th onClick={toggleSort}>
                            Daily Report 또는 B/L 내용 등
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {Array.from({ length: 8 }).map((_, i) => (
                          <tr key={i}>
                            <td className='t-left'>Invoice No.</td>
                            <td>
                              {i % 2 === 0 && (
                                <div
                                  className='result_ico pass'
                                  role='img'
                                  aria-label='검증 일치'
                                />
                              )}
                              {i % 2 === 1 && (
                                <div
                                  className='result_ico fail'
                                  role='img'
                                  aria-label='검증 불일치'
                                />
                              )}
                            </td>
                            <td className='t-right'>INV-2026-04-0142</td>
                            <td className='t-right'>INV-2026-04-0142</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {/* B/L ↔ P/L tab */}
              {activeTab === 'tab2' && (
                <>
                  <div className='table_wrap table_border'>
                    <table className='my_table'>
                      <colgroup>
                        <col style={{ width: '18%' }} />
                        <col style={{ width: '10%' }} />
                        <col style={{ width: '25%' }} />
                        <col style={{ width: '18%' }} />
                        <col style={{ width: '25%' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th onClick={toggleSort}>
                            항목
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                          <th onClick={toggleSort}>
                            결과
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                          <th onClick={toggleSort}>
                            B/L (OCR)
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                          <th onClick={toggleSort}>
                            항목
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                          <th onClick={toggleSort}>
                            Daily Report (SAP)
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className='t-left'>Pieces</td>
                          <td>
                            <div
                              className='result_ico fail'
                              role='img'
                              aria-label='검증 불일치'
                            />
                          </td>
                          <td className='t-right'>75</td>
                          <td className='t-left'>Pieces(합산)</td>
                          <td className='t-right'>73</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {/* INV 내부 tab */}
              {activeTab === 'tab3' && (
                <>
                  <article className='card green line'>
                    <div className='card_title mb-9px'>
                      각 라인 금액 합 = Invoice Total
                    </div>
                    <p className='f-14px t-555 pl-28px'>
                      Line 1: $85,633.50 + Line 2: $42,816.50 = $128,450.00
                    </p>
                  </article>
                </>
              )}

              {/* Part 검증 tab */}
              {activeTab === 'tab4' && (
                <>
                  <div className='table_wrap table_border'>
                    <table className='my_table'>
                      <colgroup>
                        <col style={{ width: '18%' }} />
                        <col style={{ width: '10%' }} />
                        <col style={{ width: '25%' }} />
                        <col style={{ width: '18%' }} />
                        <col style={{ width: '25%' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th onClick={toggleSort}>
                            항목
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                          <th onClick={toggleSort}>
                            결과
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                          <th onClick={toggleSort}>
                            현재 데이터
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                          <th onClick={toggleSort}>
                            항목
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                          <th onClick={toggleSort}>
                            Master 데이터
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className='t-left'>HS Code</td>
                          <td>
                            <div
                              className='result_ico fail'
                              role='img'
                              aria-label='검증 불일치'
                            />
                          </td>
                          <td className='t-right'>$1,712.67</td>
                          <td className='t-left'>HS Code</td>
                          <td className='t-right'>$1,704.00</td>
                        </tr>
                        <tr>
                          <td className='t-left'>신규 세번</td>
                          <td>
                            <div
                              className='result_ico pass'
                              role='img'
                              aria-label='검증 일치'
                            />
                          </td>
                          <td className='t-right'>JP</td>
                          <td className='t-left'>Master</td>
                          <td className='t-right'>
                            <div className='badge ver2 orange'>미등록</div>
                          </td>
                        </tr>
                        <tr>
                          <td className='t-left'>COO</td>
                          <td>
                            <div
                              className='result_ico pass'
                              role='img'
                              aria-label='검증 일치'
                            />
                          </td>
                          <td className='t-right'>$128,450.00</td>
                          <td className='t-left'>COO</td>
                          <td className='t-right'>$127,800.00</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default WorkProgressDetailPublish;
