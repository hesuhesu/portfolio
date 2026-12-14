import { useState } from 'react';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import PaginationPublish from '../../common/components/pagination/PaginationPublish';

const UserManagePublish = () => {
  const [activeTab, setActiveTab] = useState<'tab1' | 'tab2'>('tab1');

  return (
    <>
      <h3 className='title web'>사용자 계정 관리</h3>
      <section className='main_filter'>
        <div className='flex_row_center g-8px'>
          <article className='tab_btn_wrap'>
            <button
              className={`tab-btn ${activeTab === 'tab1' ? 'active' : ''}`}
              onClick={() => setActiveTab('tab1')}
            >
              고객
            </button>
            <button
              className={`tab-btn ${activeTab === 'tab2' ? 'active' : ''}`}
              onClick={() => setActiveTab('tab2')}
            >
              직원
            </button>
          </article>
          <div className='filter_contents_wrap w-334px'>
            <div className='select-label'>
              <span>검색</span>
            </div>
            {activeTab === 'tab1' && (
              <input
                type='text'
                className='select-input ver2'
                placeholder='거래처 코드 또는 거래처명을 입력해 주세요.'
              />
            )}
            {activeTab === 'tab2' && (
              <input
                type='text'
                className='select-input ver2'
                placeholder='아이디 또는 이름을 입력해 주세요.'
              />
            )}
          </div>
          <TotalBtnPublish btnText='검색' className='color1 search_btn' />
        </div>
      </section>
      <section className='main_contents'>
        <div className='flex_row_between'>
          <div className='sub_title_sec'>
            <h5 className='sub_title'>목록</h5>
            <p className='total mb-10px'>
              검색기록 <b className='point'>20</b>건
            </p>
          </div>
          <TotalBtnPublish className='black' btnText='+ 마스터 파일 등록' />
        </div>
        {activeTab === 'tab1' && (
          <>
            <table className='my_table web mb-25px'>
              <colgroup>
                <col style={{ width: '70px' }} />
                <col style={{ width: '70px' }} />
                <col style={{ width: '13.65%' }} />
                <col style={{ width: '14.39%' }} />
                <col style={{ width: '9.93%' }} />
                <col style={{ width: '9.93%' }} />
                <col style={{ width: '13.65%' }} />
                <col />
                <col style={{ width: '9.93%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>
                    <div className='flex_center_center'>
                      <input
                        type='checkbox'
                        name=''
                        id=''
                        className='my_checkbox'
                      />
                    </div>
                  </th>
                  <th>No.</th>
                  <th>거래처 코드</th>
                  <th>거래처명</th>
                  <th>대표자</th>
                  <th>담당자</th>
                  <th>연락처</th>
                  <th>메일주소</th>
                  <th>수정</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(
                  (item) => (
                    <tr key={item}>
                      <td>
                        <input
                          type='checkbox'
                          name=''
                          id=''
                          className='my_checkbox'
                        />
                      </td>
                      <td>{item + 1}</td>
                      <td>123456</td>
                      <td className='t-left'>(주)스트라우만</td>
                      <td>김대표</td>
                      <td>이고객</td>
                      <td>010-1234-5678</td>
                      <td className='t-left '>staumann@email.com</td>
                      <td className='pd-0px'>
                        <TotalBtnPublish
                          className='grey3 w-48px h-28px f-14px m-auto'
                          btnText='수정'
                        />
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
            <div className='contents_bottom_wrap'>
              <div className='web-bottom_btns_wrap left'>
                <TotalBtnPublish className='grey1' btnText='선택 삭제' />
              </div>

              <PaginationPublish />

              <div className='web-bottom_btns_wrap right'>
                <TotalBtnPublish className='black' btnText='+ 고객 계정 등록' />
              </div>
            </div>
          </>
        )}

        {activeTab === 'tab2' && (
          <>
            <table className='my_table web mb-25px'>
              <colgroup>
                <col style={{ width: '70px' }} />
                <col style={{ width: '70px' }} />
                <col />
                <col />
                <col />
                <col style={{ width: '9.93%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>
                    <div className='flex_center_center'>
                      <input
                        type='checkbox'
                        name=''
                        id=''
                        className='my_checkbox'
                      />
                    </div>
                  </th>
                  <th>No.</th>
                  <th>직무</th>
                  <th>아이디</th>
                  <th>담당자</th>
                  <th>수정</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(
                  (item) => (
                    <tr className='pointer' key={item}>
                      <td>
                        <input
                          type='checkbox'
                          name=''
                          id=''
                          className='my_checkbox'
                        />
                      </td>
                      <td>{item + 1}</td>
                      <td className='t-left'>영업담당자</td>
                      <td className='t-left'>a12314561</td>
                      <td>최영업</td>
                      <td className='pd-0px'>
                        <TotalBtnPublish
                          className='grey3 w-48px h-28px f-14px m-auto'
                          btnText='수정'
                        />
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
            <div className='contents_bottom_wrap'>
              <div className='web-bottom_btns_wrap left'>
                <TotalBtnPublish className='grey1' btnText='선택 삭제' />
                <TotalBtnPublish
                  className='line w-164px'
                  btnText='선택 비밀번호 초기화'
                />
              </div>

              <PaginationPublish />

              <div className='web-bottom_btns_wrap right'>
                <TotalBtnPublish className='black' btnText='+ 직원 계정 등록' />
              </div>
            </div>
          </>
        )}
      </section>
    </>
  );
};

export default UserManagePublish;
