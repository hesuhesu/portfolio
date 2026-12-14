import { useState } from 'react';
import DateRangePicker from '../../common/components/datepicker/DateRangePicker';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import CustomSelectPublish from '../../common/components/selectbox/CustomSelectPublish';
import PaginationPublish from '../../common/components/pagination/PaginationPublish';

const RemarksListPublish = () => {
  const [activeTab, setActiveTab] = useState<'tab1' | 'tab2'>('tab1');

  const [sort, setSort] = useState<'up' | 'down' | ''>('');

  const toggleSort = () => {
    setSort((prev) => (prev === '' ? 'up' : prev === 'up' ? 'down' : ''));
  };

  return (
    <>
      <h3 className='title mb-26px'>특이사항</h3>

      <div className='menu_tab_btn_wrap mb-20px'>
        <button
          className={`tab-btn ${activeTab === 'tab1' ? 'active' : ''}`}
          onClick={() => setActiveTab('tab1')}
        >
          판단로그
        </button>
        <button
          className={`tab-btn ${activeTab === 'tab2' ? 'active' : ''}`}
          onClick={() => setActiveTab('tab2')}
        >
          업체 지시사항
        </button>
      </div>

      {/* 판단로그 tab */}
      {activeTab === 'tab1' && (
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
                placeholder='내용/INV No./작성자'
              />
            </article>
            <TotalBtnPublish btnText='검색' className='color2 search' />
          </section>

          <section className='contents_sec maxw-1200px'>
            <div className='contents_header'>
              <p className='c_header_title'>판단로그 목록</p>
            </div>
            <div className='contents_sec_main'>
              <div className='search_result mb-20px'>
                검색 결과 <b>36</b>건
              </div>
              <div className='table_wrap table_border mb-20px'>
                <table className='my_table'>
                  <colgroup>
                    <col style={{ width: '60px' }} />
                    <col style={{ width: '47%' }} />
                    <col style={{ width: '22%' }} />
                    <col style={{ width: '140px' }} />
                    <col style={{ width: '140px' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th onClick={toggleSort}>
                        No.
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        내용
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        관련 INV
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        작성자
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        작성일자
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: 10 }).map((_, i) => (
                      <tr key={i} className='pointer'>
                        <td>{i + 1}</td>
                        <td className='t-left'>
                          Invoice Line 합계와 시스템 산출 금액 확인 완료
                        </td>
                        <td>INV-2026-0420-018</td>
                        <td>이수민</td>
                        <td>2026.05.30</td>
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

      {/* 업체 지시사항 tab */}
      {activeTab === 'tab2' && (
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
                placeholder='내용/INV No./작성자'
              />
            </article>
            <TotalBtnPublish btnText='검색' className='color2 search' />
          </section>

          <section className='contents_sec maxw-1200px'>
            <div className='contents_header'>
              <p className='c_header_title'>업체 지시사항 목록</p>
              <TotalBtnPublish btnText='+ 등록' className='color1 plr-12px' />
            </div>
            <div className='contents_sec_main'>
              <div className='search_result mb-20px'>
                검색 결과 <b>36</b>건
              </div>
              <div className='table_wrap table_border mb-20px'>
                <table className='my_table'>
                  <colgroup>
                    <col style={{ width: '60px' }} />
                    <col style={{ width: '47%' }} />
                    <col style={{ width: '22%' }} />
                    <col style={{ width: '140px' }} />
                    <col style={{ width: '140px' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th onClick={toggleSort}>
                        No.
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        내용
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        관련 INV
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        작성자
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                      <th onClick={toggleSort}>
                        작성일자
                        <div className={sort ? `sort ${sort}` : 'sort'} />
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: 10 }).map((_, i) => (
                      <tr key={i} className='pointer'>
                        <td>{i + 1}</td>
                        <td className='t-left'>
                          Invoice Line 합계와 시스템 산출 금액 확인 완료
                        </td>
                        <td>INV-2026-0420-018</td>
                        <td>이수민</td>
                        <td>2026.05.30</td>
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
    </>
  );
};

export default RemarksListPublish;
