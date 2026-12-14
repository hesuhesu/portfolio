import { useState } from 'react';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import PaginationPublish from '../../common/components/pagination/PaginationPublish';
import CustomInputSelectPublish from '../../common/components/selectbox/CustomInputSelectPublish';

const CommonRulesListPublish = () => {
  const [activeTab, setActiveTab] = useState<'tab1' | 'tab2' | 'tab3'>('tab1');
  const [sort, setSort] = useState<'up' | 'down' | ''>('');

  const toggleSort = () => {
    setSort((prev) => (prev === '' ? 'up' : prev === 'up' ? 'down' : ''));
  };

  const reviewerOptions = [
    {
      value: 'kim',
      label: '김지훈',
      subLabel: '팀장',
      description: '플랫폼 개발팀',
    },
    {
      value: 'park',
      label: '박서민',
      subLabel: '선임',
      description: '플랫폼 개발팀',
    },
    {
      value: 'lee',
      label: '이도현',
      subLabel: '책임',
      description: '데이터 플랫폼팀',
    },
    { value: 'yoon', label: '윤하림', subLabel: '책임', description: '재무팀' },
    {
      value: 'yoon2',
      label: '윤하림2',
      subLabel: '책임',
      description: '재무팀',
    },
    {
      value: 'yoon3',
      label: '윤하림3',
      subLabel: '책임',
      description: '재무팀',
    },
    {
      value: 'yoon4',
      label: '윤하림4',
      subLabel: '책임',
      description: '재무팀',
    },
    {
      value: 'yoon5',
      label: '윤하림5',
      subLabel: '책임',
      description: '재무팀',
    },
  ];

  return (
    <>
      <h3 className='title mb-26px'>공통 룰 관리</h3>
      <div className='menu_tab_btn_wrap mb-20px'>
        <button
          className={`tab-btn ${activeTab === 'tab1' ? 'active' : ''}`}
          onClick={() => setActiveTab('tab1')}
        >
          룰 관리
        </button>
        <button
          className={`tab-btn ${activeTab === 'tab2' ? 'active' : ''}`}
          onClick={() => setActiveTab('tab2')}
        >
          룰별 스코어/가중치 설정
        </button>
        <button
          className={`tab-btn ${activeTab === 'tab3' ? 'active' : ''}`}
          onClick={() => setActiveTab('tab3')}
        >
          위험도 등급 설정
        </button>
      </div>

      {/* 룰 관리 Tab */}
      {activeTab === 'tab1' && (
        <>
          <section className='filter_sec mb-20px'>
            <article className='filter_contents_wrap'>
              <div className='select-label'>
                <span>검색어</span>
              </div>
              <input
                type='text'
                className='my_input w-240px'
                placeholder='Condition/상세/목적'
              />
            </article>
            <TotalBtnPublish btnText='검색' className='color2 search' />
          </section>

          <section className='contents_sec'>
            <div className='contents_header'>
              <p className='c_header_title'>룰 목록</p>
              <TotalBtnPublish btnText='+ 등록' className='color1 plr-12px' />
            </div>
            <div className='contents_sec_main'>
              <div className='search_result mb-20px'>
                검색 결과 <b>36</b>건
              </div>
              <div className='table_wrap table_border mb-20px'>
                <table className='my_table'>
                  <colgroup>
                    <col style={{ width: '70px' }} />
                    <col style={{ width: '36%' }} />
                    <col style={{ width: '8.9%' }} />
                    <col style={{ width: '8.9%' }} />
                    <col style={{ width: '21%' }} />
                    <col style={{ width: '21%' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th onClick={toggleSort}>
                        No.
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        Condition
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        RiskScore
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        Weight
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        상세
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        목적
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: 10 }).map((_, i) => (
                      <tr key={i} className='pointer'>
                        <td>{i + 1}</td>
                        <td className='t-left'>
                          인보이스 해외거래처 - 등록된 해외거래처 비교 (신규
                          여부 판단)
                        </td>
                        <td className='t-right'>1</td>
                        <td className='t-right'>1</td>
                        <td className='t-left'>인보이스 누락 여부 확인</td>
                        <td className='t-left'>인보이스 누락 여부 확인</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className='contents_bottom_wrap'>
                <PaginationPublish />
              </div>
            </div>
          </section>
        </>
      )}

      {/* 룰별 스코어/가중치 설정 Tab */}
      {activeTab === 'tab2' && (
        <>
          <section className='filter_sec mb-20px'>
            <article className='filter_contents_wrap'>
              <div className='select-label'>
                <span>검색어</span>
              </div>
              <input
                type='text'
                className='my_input w-240px'
                placeholder='Rule_ID/검증 조건'
              />
            </article>
            <TotalBtnPublish btnText='검색' className='color2 search' />
          </section>

          <section className='contents_sec'>
            <div className='contents_header'>
              <p className='c_header_title'>룰 목록</p>
            </div>
            <div className='contents_sec_main'>
              <div className='search_result mb-20px'>
                검색 결과 <b>36</b>건
              </div>
              <div className='table_wrap table_border mb-20px'>
                <table className='my_table'>
                  <colgroup>
                    <col style={{ width: '70px' }} />
                    <col style={{ width: '19%' }} />
                    <col style={{ width: '51%' }} />
                    <col style={{ width: '12.8%' }} />
                    <col style={{ width: '12.8%' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th onClick={toggleSort}>
                        No.
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        Rule_ID
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        검증 조건
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        Risk score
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
                        <td>{i + 1}</td>
                        <td className='t-left'>comm_Rule_{i + 1}</td>
                        <td className='t-left'>
                          인보이스 해외거래처 - 등록된 해외거래처 비교 (신규
                          여부 판단)
                        </td>
                        <td>
                          <input type='number' className='my_input' />
                        </td>
                        <td>
                          <input type='text' className='my_input' />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className='main_foot_sec'>
                <div className='lef' />
                <div className='contents_bottom_wrap'>
                  <PaginationPublish />
                </div>
                <div className='right'>
                  <TotalBtnPublish btnText='저장' className='color1' />
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* 위험도 등급 설정 Tab */}
      {activeTab === 'tab3' && (
        <>
          <section className='contents_sec maxw-1200px'>
            <div className='contents_header'>
              <p className='c_header_title'>위험도 등급 설정</p>
            </div>
            <div className='contents_sec_main'>
              <div className='grid_2_wrap g-20px'>
                <article className='risk_level_card green'>
                  <p className='lv_title'>
                    <span className='level'>D0</span>
                    특이사항 없음
                  </p>
                  <div className='table_wrap table_border'>
                    <table className='my_table col_table'>
                      <colgroup>
                        <col style={{ width: '140px' }} />
                        <col />
                      </colgroup>
                      <tbody>
                        <tr>
                          <th>Score 범위</th>
                          <td>
                            <div className='flex_row_center g-8px'>
                              <input type='text' className='my_input' />
                              <span className='f-15px lh-140 t-grey nowrap'>
                                점 이하
                              </span>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>가중치 범위</th>
                          <td>
                            <input type='text' className='my_input' />
                          </td>
                        </tr>
                        <tr>
                          <th>검토 담당자</th>
                          <td>자동 처리(승인 불필요)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </article>
                <article className='risk_level_card blue'>
                  <p className='lv_title'>
                    <span className='level'>D1</span>
                    User 검토
                  </p>
                  <div className='table_wrap table_border'>
                    <table className='my_table col_table'>
                      <colgroup>
                        <col style={{ width: '140px' }} />
                        <col />
                      </colgroup>
                      <tbody>
                        <tr>
                          <th>Score 범위</th>
                          <td>
                            <div className='flex_row_center g-8px'>
                              <input type='text' className='my_input' />
                              <span className='f-15px lh-140 t-grey nowrap'>
                                점 이하
                              </span>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>가중치 범위</th>
                          <td>
                            <input type='text' className='my_input' />
                          </td>
                        </tr>
                        <tr>
                          <th rowSpan={2}>검토 담당자</th>
                          <td className='ptb-4px'>
                            <CustomInputSelectPublish
                              options={reviewerOptions}
                            />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </article>
                <article className='risk_level_card orange'>
                  <p className='lv_title'>
                    <span className='level'>D2</span>
                    팀장 승인
                  </p>
                  <div className='table_wrap table_border'>
                    <table className='my_table col_table'>
                      <colgroup>
                        <col style={{ width: '140px' }} />
                        <col />
                      </colgroup>
                      <tbody>
                        <tr>
                          <th>Score 범위</th>
                          <td>
                            <div className='flex_row_center g-8px'>
                              <input type='text' className='my_input' />
                              <span className='f-15px lh-140 t-grey nowrap'>
                                점 이하
                              </span>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>가중치 범위</th>
                          <td>
                            <input type='text' className='my_input' />
                          </td>
                        </tr>
                        <tr>
                          <th rowSpan={2}>검토 담당자</th>
                          <td className='ptb-4px'>
                            <CustomInputSelectPublish
                              options={reviewerOptions}
                            />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </article>
                <article className='risk_level_card red'>
                  <p className='lv_title'>
                    <span className='level'>D3</span>
                    관리자 승인
                  </p>
                  <div className='table_wrap table_border'>
                    <table className='my_table col_table'>
                      <colgroup>
                        <col style={{ width: '140px' }} />
                        <col />
                      </colgroup>
                      <tbody>
                        <tr>
                          <th>Score 범위</th>
                          <td>
                            <div className='flex_row_center g-8px'>
                              <input type='text' className='my_input' />
                              <span className='f-15px lh-140 t-grey nowrap'>
                                점 이하
                              </span>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>가중치 범위</th>
                          <td>
                            <input type='text' className='my_input' />
                          </td>
                        </tr>
                        <tr>
                          <th rowSpan={2}>검토 담당자</th>
                          <td className='ptb-4px'>
                            <CustomInputSelectPublish
                              options={reviewerOptions}
                            />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </article>
              </div>
              <div className='flex_end mt-20px'>
                <TotalBtnPublish btnText='저장' className='color1' />
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
};

export default CommonRulesListPublish;
