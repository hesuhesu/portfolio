import { useState } from 'react';
import { Tooltip } from 'react-tooltip';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import DateRangePicker from '../../common/components/datepicker/DateRangePicker';
import CustomSelectPublish from '../../common/components/selectbox/CustomSelectPublish';
import ChatBotButtonPublish from '../../common/components/chatbot/ChatBotButtonPublish';
import AiChatListModalPublish from '../../common/components/chatbot/AiChatListModalPublish';
import '../../common/components/chatbot/chatbot-publish.scss';

const MainPublish = () => {
  const [activeTab, setActiveTab] = useState<'tab1' | 'tab2' | 'tab3'>('tab1');
  const [sort, setSort] = useState<'up' | 'down' | ''>('');
  const [showChatList, setShowChatList] = useState(false);

  const toggleSort = () => {
    setSort((prev) => (prev === '' ? 'up' : prev === 'up' ? 'down' : ''));
  };

  return (
    <>
      {/* 툴팁 */}
      <Tooltip
        id='my-tooltip-children-card1'
        className='guide_white'
        place='top'
      >
        <div>
          <div className='flex_row_center g-10px mb-4px'>
            <span className='guide_tooltip_icon' />
            <b className='f-700 f-14px t-444'>summary</b>
          </div>
          <p className='f-14px t-444 lh-140 tooltip_text'>
            신규 HS <b className='f-700'>N</b>건, HS 상이{' '}
            <b className='f-700'>N</b>건
          </p>
        </div>
      </Tooltip>

      <div className='grid_4_wrap g-20px mb-20px'>
        <article className='main_card blue'>
          <div className='flex_row_between_center flex_wrap'>
            <b className='main_card_title'>금일 업로드</b>
            <span className='date'>2026.06.02</span>
          </div>
          <div className='flex_end'>
            <b className='c_count'>
              24<span>건</span>
            </b>
          </div>
        </article>
        <article
          className='main_card red'
          data-tooltip-id='my-tooltip-children-card1'
        >
          <div className='flex_row_between_center'>
            <b className='main_card_title'>검토 필요 건수</b>
          </div>
          <div className='flex_end'>
            <b className='c_count'>
              21<span>건</span>
            </b>
          </div>
        </article>
        <article className='main_card orange'>
          <div className='flex_row_between_center'>
            <b className='main_card_title'>승인 대기</b>
          </div>
          <div className='flex_end'>
            <b className='c_count'>
              7<span>건</span>
            </b>
          </div>
        </article>
        <article className='main_card yellow'>
          <div className='flex_row_between_center'>
            <b className='main_card_title'>승인 완료</b>
          </div>
          <div className='flex_end'>
            <b className='c_count'>
              14<span>건</span>
            </b>
          </div>
        </article>
      </div>

      <section className='filter_sec mb-20px'>
        <CustomSelectPublish
          options={[{ value: 'option1', label: '전체' }]}
          defaultValue='option1'
          className='w-160px'
          selectLabel='등급'
        />
        <CustomSelectPublish
          options={[{ value: 'option1', label: '전체' }]}
          defaultValue='option1'
          className='w-186px'
          selectLabel='승인상태'
        />
        <CustomSelectPublish
          options={[{ value: 'option1', label: '전체' }]}
          defaultValue='option1'
          className='w-186px'
          selectLabel='긴급여부'
        />
        <DateRangePicker />
        <article className='filter_contents_wrap'>
          <div className='select-label'>
            <span>검색어</span>
          </div>
          <input
            type='text'
            className='my_input w-240px'
            placeholder='B/L No.'
          />
        </article>
        <TotalBtnPublish btnText='검색' className='color2 search' />
      </section>

      <div className='menu_tab_btn_wrap mb-20px'>
        <button
          className={`tab-btn ${activeTab === 'tab1' ? 'active' : ''}`}
          onClick={() => setActiveTab('tab1')}
        >
          전체
          <span className='tab_count'>5</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'tab2' ? 'active' : ''}`}
          onClick={() => setActiveTab('tab2')}
        >
          긴급
          <span className='tab_count'>4</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'tab3' ? 'active' : ''}`}
          onClick={() => setActiveTab('tab3')}
        >
          대기
          <span className='tab_count'>1</span>
        </button>
      </div>

      <section className='contents_sec'>
        <div className='contents_header'>
          <p className='c_header_title'>진행중인 업무</p>
          <button className='detail_btn'>상세보기</button>
        </div>
        <div className='contents_sec_main pt-0px pb-8px'>
          <table className='my_table main_table'>
            <colgroup>
              <col style={{ width: '80px' }} />
            </colgroup>
            <thead>
              <tr>
                <th onClick={toggleSort}>
                  등급
                  <div className={sort ? `sort ${sort}` : 'sort'} />
                </th>
                <th onClick={toggleSort}>
                  승인 상태
                  <div className={sort ? `sort ${sort}` : 'sort'} />
                </th>
                <th onClick={toggleSort}>
                  B/L NUMBER
                  <div className={sort ? `sort ${sort}` : 'sort'} />
                </th>
                <th onClick={toggleSort}>
                  검토필요(건수)
                  <div className={sort ? `sort ${sort}` : 'sort'} />
                </th>
                <th onClick={toggleSort}>
                  긴급 여부
                  <div className={sort ? `sort ${sort}` : 'sort'} />
                </th>
                <th onClick={toggleSort}>
                  담당자
                  <div className={sort ? `sort ${sort}` : 'sort'} />
                </th>
                <th onClick={toggleSort}>
                  RISK SCORE
                  <div className={sort ? `sort ${sort}` : 'sort'} />
                </th>
                <th onClick={toggleSort}>
                  등록 시간
                  <div className={sort ? `sort ${sort}` : 'sort'} />
                </th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  <td>
                    {i % 4 === 0 && <div className='badge red'>D3</div>}
                    {i % 4 === 1 && <div className='badge orange'>D2</div>}
                    {i % 4 === 2 && <div className='badge blue'>D1</div>}
                    {i % 4 === 3 && <div className='badge green'>DO</div>}
                  </td>
                  <td>
                    {i % 2 === 0 && (
                      <span className='status dot blue'>승인 요청</span>
                    )}
                    {i % 2 === 1 && (
                      <span className='status dot grey'>승인 대기</span>
                    )}
                  </td>
                  <td>KRPUS2504-0031</td>
                  <td className='t-left'>신규 HS</td>
                  <td>
                    {i % 2 === 0 && (
                      <span className='status icon red2'>긴급</span>
                    )}
                    {i % 2 === 1 && (
                      <span className='status dot grey'>대기</span>
                    )}
                  </td>
                  <td>정민서</td>
                  <td>55</td>
                  <td>
                    5분 전<span className='f-15px t-ab ml-4px'>14:27</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ChatBotButtonPublish
        isActive={showChatList}
        chatIconClick={() => setShowChatList((prev) => !prev)}
      />
      {showChatList && (
        <AiChatListModalPublish onClose={() => setShowChatList(false)} />
      )}
    </>
  );
};

export default MainPublish;
