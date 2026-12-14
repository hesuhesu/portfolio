import { useState } from 'react';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import PaginationPublish from '../../common/components/pagination/PaginationPublish';

const PurchaseRequestPublish = () => {
  const [activeTab, setActiveTab] = useState<'tab1' | 'tab2' | 'tab3'>('tab1');

  const handleTabClick = (tab: 'tab1' | 'tab2' | 'tab3') => {
    setActiveTab(tab);
  };

  return (
    <>
      <div className='main_contents_sec'>
        <section className='flex_row_between_center mb-16px'>
          <div className='tab_wrap'>
            <button
              className={`tab-btn ${activeTab === 'tab1' ? 'active' : ''}`}
              onClick={() => handleTabClick('tab1')}
            >
              전체
            </button>
            <button
              className={`tab-btn ${activeTab === 'tab2' ? 'active' : ''}`}
              onClick={() => handleTabClick('tab2')}
            >
              주자재
            </button>
            <button
              className={`tab-btn ${activeTab === 'tab3' ? 'active' : ''}`}
              onClick={() => handleTabClick('tab3')}
            >
              소모자재 및 기타
            </button>
          </div>

          <article className='bg_grey'>
            <span className='mr-12px'>발주자재 합계 금액</span>
            <span className='t-444'>
              <span className='point f-500'>1,300,000</span>원
            </span>
          </article>
        </section>

        <section className='main_contents'>
          <div className='flex_row_between_center mb-14px'>
            <h3 className='title'>
              구매요청 목록<span className='point'>12</span>건
            </h3>
            <div className='flex_row_center g-10px'>
              <TotalBtnPublish
                btnText='엑셀 다운로드'
                className='grey2 excel'
              />
              <TotalBtnPublish
                btnText='구매 지급요청'
                className='color1 plus'
              />
            </div>
          </div>
          {activeTab === 'tab1' && (
            <>
              <div className='table_wrap mb-16px'>
                <table className='my_table web_table'>
                  <colgroup>
                    <col style={{ width: '60px' }} />
                    <col style={{ width: '200px' }} />
                    <col style={{ width: '200px' }} />
                    <col />
                    <col style={{ width: '160px' }} />
                    <col style={{ width: '200px' }} />
                    <col style={{ width: '160px' }} />
                    <col style={{ width: '160px' }} />
                    <col style={{ width: '160px' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>No.</th>
                      <th>
                        <div className='th_wrap'>
                          <span>요청일자</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>납기일자</th>
                      <th>
                        <div className='th_wrap'>
                          <span>품목</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>수량</th>
                      <th>
                        <div className='th_wrap'>
                          <span>금액</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>요청팀</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>요청자</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>상태</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className='pointer'>
                      <td>1</td>
                      <td>2025.09.01</td>
                      <td className='t-red'>2025.09.01</td>
                      <td className='t-left'>
                        PIPE, 파이프<span className='separator'>|</span>STS,
                        SUS, 304, SCH 10S<span className='separator'>|</span>80A
                      </td>
                      <td>2(단위)</td>
                      <td className='t-right'>0</td>
                      <td>A팀</td>
                      <td>홍길동</td>
                      <td>
                        <span className='status d'>반려</span>
                      </td>
                    </tr>
                    <tr className='pointer active'>
                      <td>2</td>
                      <td>2025.09.01</td>
                      <td className=''>-</td>
                      <td className='t-left'>예시 품목 A</td>
                      <td>2(단위)</td>
                      <td className='t-right'>신규</td>
                      <td>A팀</td>
                      <td>김길동</td>
                      <td>
                        <span className='status c'>지급완료</span>
                      </td>
                    </tr>
                    <tr className='pointer'>
                      <td>3</td>
                      <td>2025.09.01</td>
                      <td className=''>2025.09.01</td>
                      <td className='t-left'>
                        카테고리1<span className='separator'>|</span>카테고리2
                        <span className='separator'>|</span>카테고리3
                      </td>
                      <td>2(단위)</td>
                      <td className='t-right'>기타</td>
                      <td>A팀</td>
                      <td>이길동</td>
                      <td>
                        <span className='status b'>요청취소</span>
                      </td>
                    </tr>
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                      <tr className='pointer'>
                        <td>{item + 4}</td>
                        <td>2025.09.01</td>
                        <td className=''>-</td>
                        <td className='t-left'>예시 품목 B</td>
                        <td>2(단위)</td>
                        <td className='t-right'>0</td>
                        <td>A팀</td>
                        <td>홍길동</td>
                        <td>
                          <span className='status a'>요청</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <PaginationPublish />
            </>
          )}
        </section>
      </div>
    </>
  );
};

export default PurchaseRequestPublish;
