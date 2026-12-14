import { useState } from 'react';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import DateRangePicker from '../../common/components/datepicker/DateRangePicker';
import PaginationPublish from '../../common/components/pagination/PaginationPublish';
import CustomSelectPublish from '../../common/components/selectbox/CustomSelectPublish';

const ApprovalPublish = () => {
  const [sort, setSort] = useState<'up' | 'down' | ''>('');

  const toggleSort = () => {
    setSort((prev) => (prev === '' ? 'up' : prev === 'up' ? 'down' : ''));
  };

  return (
    <>
      <h3 className='title mb-26px'>승인 처리​</h3>
      <section className='filter_sec mb-20px'>
        <DateRangePicker />
        <CustomSelectPublish
          options={[{ value: 'option1', label: '전체' }]}
          defaultValue='option1'
          className='w-200px'
          selectLabel='위험도 등급'
        />
        <CustomSelectPublish
          options={[{ value: 'option1', label: '전체' }]}
          defaultValue='option1'
          className='w-200px'
          selectLabel='상태'
        />
        <article className='filter_contents_wrap'>
          <div className='select-label'>
            <span>검색어</span>
          </div>
          <input
            type='text'
            className='my_input w-230px'
            placeholder='B/L No.'
          />
        </article>
        <TotalBtnPublish btnText='검색' className='color2 search' />
      </section>

      <div className='flex_row g-20px'>
        <section className='contents_sec'>
          <div className='contents_header'>
            <p className='c_header_title'>승인 문서 목록</p>
          </div>
          <div className='contents_sec_main'>
            <div className='search_result mb-20px'>
              검색 결과 <b>36</b>건
            </div>
            <div className='table_wrap table_border mb-20px'>
              <table className='my_table minw-1100px'>
                <colgroup>
                  <col style={{ width: '70px' }} />
                  <col style={{ width: '120px' }} />
                  <col style={{ width: '23%' }} />
                  <col style={{ width: '10%' }} />
                  <col style={{ width: '10%' }} />
                  <col style={{ width: '10%' }} />
                  <col style={{ width: '14%' }} />
                  <col style={{ width: '14%' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th onClick={toggleSort}>
                      No.
                      <div className={sort ? `sort ${sort}` : 'sort'} />
                    </th>
                    <th onClick={toggleSort}>
                      긴급
                      <div className={sort ? `sort ${sort}` : 'sort'} />
                    </th>
                    <th onClick={toggleSort}>
                      B/L No
                      <div className={sort ? `sort ${sort}` : 'sort'} />
                    </th>
                    <th onClick={toggleSort}>
                      등급
                      <div className={sort ? `sort ${sort}` : 'sort'} />
                    </th>
                    <th onClick={toggleSort}>
                      가중합산
                      <div className={sort ? `sort ${sort}` : 'sort'} />
                    </th>
                    <th onClick={toggleSort}>
                      이달 Rule
                      <div className={sort ? `sort ${sort}` : 'sort'} />
                    </th>
                    <th onClick={toggleSort}>
                      요청일자
                      <div className={sort ? `sort ${sort}` : 'sort'} />
                    </th>
                    <th onClick={toggleSort}>
                      상태
                      <div className={sort ? `sort ${sort}` : 'sort'} />
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: 15 }).map((_, i) => (
                    <tr key={i} className='pointer'>
                      <td>{i + 1}</td>
                      <td>
                        {i % 2 === 0 && (
                          <span className='status red2 icon'>긴급</span>
                        )}
                        {i % 2 === 1 && '-'}
                      </td>
                      <td>KRPUS2504-0031</td>
                      <td>
                        {i % 4 === 0 && <div className='badge red'>D3</div>}
                        {i % 4 === 1 && <div className='badge orange'>D2</div>}
                        {i % 4 === 2 && <div className='badge blue'>D1</div>}
                        {i % 4 === 3 && <div className='badge green'>D0</div>}
                      </td>
                      <td className='t-right'>82.0</td>
                      <td className='t-right'>3건</td>
                      <td>2026.05.30</td>
                      <td>
                        {i % 2 === 0 && (
                          <span className='status dot green'>승인 완료</span>
                        )}
                        {i % 2 === 1 && (
                          <span className='status dot grey'>대기</span>
                        )}
                      </td>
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

        <section className='contents_sec maxw-400px minw-300px'>
          <div className='contents_header'>
            <p className='c_header_title'>승인 문서 상세</p>
            <label className='checkbox_wrap'>
              <input type='checkbox' name='urgent' className='my_checkbox' />
              <span>긴급 처리</span>
            </label>
          </div>
          <div className='contents_sec_main flex_col g-16px'>
            <div className='alert_red'>
              <p className='alert_text lh-140'>
                긴급 건으로 지정되었습니다.
                <br />
                결재 담당자에게 메일 알람이 발송됩니다.
              </p>
            </div>
            <article className='card red flex_row_between h-63px'>
              <div className='flex_col_between'>
                <div className='card_title'>Directive Level D3</div>
                <span className='f-500 f-10px t-ab pl-28px'>
                  관리자 승인 필요
                </span>
              </div>
              <div className='flex_col_between align-items-end'>
                <div className='card_count w-fit'>
                  <b className='mr-0px'>82</b>
                </div>
                <span className='f-500 f-10px t-ab pl-28px'>가중 합산</span>
              </div>
            </article>

            <div className='info_list flex_col g-12px'>
              <div className='flex_row_between_center'>
                <span className='grid_label'>B/L No</span>
                <span className='t-right'>INV-2026-04-0140</span>
              </div>
              <div className='flex_row_between_center'>
                <span className='grid_label'>Risk Score</span>
                <span className='t-right'>80점</span>
              </div>
              <div className='flex_row_between_center'>
                <span className='grid_label'>가중 합산</span>
                <span className='t-right'>82점</span>
              </div>
              <div className='flex_row_between_center'>
                <span className='grid_label'>요청일자</span>
                <span className='t-right'>2026-04-27</span>
              </div>
              <div className='flex_row_between_center'>
                <span className='grid_label'>업로드 담당자</span>
                <span className='t-right'>이정민</span>
              </div>
            </div>

            <div className='flex_col g-14px'>
              <div className='flex_row_center g-8px'>
                <b className='f-14px'>이달 Rule</b>
                <div className='tab_count br-50px ml-0px plr-6px'>
                  <b>3</b>/10
                </div>
              </div>
              <article className='grey_line flex_col g-10px'>
                <div className='flex_row_between flex_wrap g-8px'>
                  <div className='flex_row_center g-11px'>
                    <div className='badge grey'>R-01</div>
                    <b>이전 단가 대비 +10% 초과</b>
                  </div>
                  <div className='flex_row_center g-8px'>
                    <span className='f-14px t-red3'>S: 15</span>
                    <span className='f-14px t-555'>W: 0</span>
                  </div>
                </div>
                <p className='f-14px t-grey2'>
                  NV Unit Price vs DR Unit Price 비교
                </p>
                <textarea
                  name=''
                  id=''
                  className='my_textarea minh-68px'
                  placeholder='승인 사유를 입력하세요.'
                ></textarea>
              </article>
              <article className='grey_line flex_col g-10px'>
                <div className='flex_row_between flex_wrap g-8px'>
                  <div className='flex_row_center g-11px'>
                    <div className='badge grey'>R-06</div>
                    <b>BL-PL 포장수량 불일치</b>
                  </div>
                  <div className='flex_row_center g-8px'>
                    <span className='f-14px t-555'>S: 0</span>
                    <span className='f-14px t-red3'>W: 0</span>
                  </div>
                </div>
                <p className='f-14px t-grey2'>
                  BL 포장수량 vs PL 포장수량 (합산) 비교
                </p>
                <hr className='hr1 color2' />
                <p className='f-14px lh-140'>
                  승인 사유를 입력했을 때 <br />
                  2줄일 때
                </p>
              </article>
            </div>

            <div className='flex_col g-20px'>
              <b className='f-14px'>결재선 지정</b>
              <div className='flex_col g-10px'>
                <span className='grid_label'>결재자</span>
                <CustomSelectPublish
                  options={[{ value: 'option1', label: '이수민(부서장)' }]}
                  defaultValue='option1'
                  className='h-36px br-dc'
                />
                <article className='line_item'>
                  <span>이수민(부서장)</span>
                  <div className='badge ver2 orange'>승인 대기</div>
                </article>
              </div>
            </div>

            <div className='flex_end'>
              <TotalBtnPublish btnText='승인' className='color1 mt-4px' />
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ApprovalPublish;
