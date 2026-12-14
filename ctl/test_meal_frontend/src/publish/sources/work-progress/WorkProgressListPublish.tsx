import { useState } from 'react';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import DateRangePicker from '../../common/components/datepicker/DateRangePicker';
import PaginationPublish from '../../common/components/pagination/PaginationPublish';
import CustomSelectPublish from '../../common/components/selectbox/CustomSelectPublish';

const WorkProgressListPublish = () => {
  const [sort, setSort] = useState<'up' | 'down' | ''>('');

  const toggleSort = () => {
    setSort((prev) => (prev === '' ? 'up' : prev === 'up' ? 'down' : ''));
  };

  return (
    <>
      <h3 className='title mb-26px'>업무 진행 현황​</h3>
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
            className='my_input w-280px'
            placeholder='INV No./수입자명'
          />
        </article>
        <TotalBtnPublish btnText='검색' className='color2 search' />
      </section>

      <section className='grid_4_wrap g-20px mb-20px'>
        <article className='card black'>
          <div className='card_title mb-8px'>전체</div>
          <p className='card_count'>
            <b>142</b>건
          </p>
        </article>
        <article className='card grey'>
          <div className='card_title mb-8px'>검토 대기</div>
          <p className='card_count'>
            <b>29</b>건
          </p>
        </article>
        <article className='card green'>
          <div className='card_title mb-8px'>승인 완료</div>
          <p className='card_count'>
            <b>57</b>건
          </p>
        </article>
        <article className='card blue'>
          <div className='card_title mb-8px'>자동 처리</div>
          <p className='card_count'>
            <b>56</b>건
          </p>
        </article>
      </section>

      <section className='contents_sec'>
        <div className='contents_header'>
          <p className='c_header_title'>검증 건 목록</p>
        </div>
        <div className='contents_sec_main'>
          <div className='search_result mb-20px'>
            검색 결과 <b>36</b>건
          </div>
          <div className='table_wrap table_border mb-20px'>
            <table className='my_table'>
              <colgroup>
                <col style={{ width: '70px' }} />
                <col style={{ width: '16.6%' }} />
                <col style={{ width: '16.6%' }} />
                <col style={{ width: '16.6%' }} />
                <col style={{ width: '11%' }} />
                <col style={{ width: '11%' }} />
                <col style={{ width: '12%' }} />
                <col style={{ width: '9%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th onClick={toggleSort}>
                    No.
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    Invoice No.
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    B/L No.
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    수입자
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    Risk Score
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    등급
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    상태
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    검증일
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 10 }).map((_, i) => (
                  <tr key={i} className='pointer'>
                    <td>{i + 1}</td>
                    <td className='t-left'>INV-2026-04-0142</td>
                    <td className='t-left'>MOLU2603140025</td>
                    <td className='t-left'>삼성전자(주)</td>
                    <td className='t-right'>92.5</td>
                    <td>
                      {i % 4 === 0 && <div className='badge red'>D3</div>}
                      {i % 4 === 1 && <div className='badge orange'>D2</div>}
                      {i % 4 === 2 && <div className='badge blue'>D1</div>}
                      {i % 4 === 3 && <div className='badge green'>D0</div>}
                    </td>
                    <td>
                      {i % 3 === 0 && (
                        <span className='status dot green'>승인 완료</span>
                      )}
                      {i % 3 === 1 && (
                        <span className='status dot grey'>검토 대기</span>
                      )}
                      {i % 3 === 2 && (
                        <span className='status dot blue'>자동 처리</span>
                      )}
                    </td>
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
  );
};

export default WorkProgressListPublish;
