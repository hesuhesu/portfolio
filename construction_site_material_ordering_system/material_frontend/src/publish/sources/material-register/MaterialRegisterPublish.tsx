import React, { useState } from 'react';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import PaginationPublish from '../../common/components/pagination/PaginationPublish';
import TableFilterPopupPublish1 from '../../common/components/tablefilter/TableFilterPopupPublish1';
import TableFilterPopupPublish2 from '../../common/components/tablefilter/TableFilterPopupPublish2';

const MaterialRegisterPublish = () => {
  const [activeTab, setActiveTab] = useState<'tab1' | 'tab2'>('tab1');

  const handleTabClick = (tab: 'tab1' | 'tab2') => {
    setActiveTab(tab);
  };

  const [activeFilter, setActiveFilter] = useState<{
    columnName: string | null;
    popupType: 'type1' | 'type2';
  }>({
    columnName: null,
    popupType: 'type1',
  });
  const [filterPosition, setFilterPosition] = useState({ top: 0, left: 0 });

  const handleFilterClick = (
    columnName: string,
    popupType: 'type1' | 'type2',
    event: React.MouseEvent,
  ) => {
    const thElement = event.currentTarget.closest('th');

    if (thElement) {
      const thRect = thElement.getBoundingClientRect();

      setFilterPosition({
        top: thRect.bottom + window.scrollY + 5,
        left: thRect.left + window.scrollX + 10,
      });
    }

    setActiveFilter(
      activeFilter.columnName === columnName
        ? { columnName: null, popupType: 'type1' }
        : { columnName, popupType },
    );
  };

  const handleCloseFilter = () => {
    setActiveFilter({ columnName: null, popupType: 'type1' });
  };

  return (
    <>
      {activeFilter.popupType === 'type1' && (
        <TableFilterPopupPublish1
          isOpen={activeFilter.columnName !== null}
          onClose={handleCloseFilter}
          position={filterPosition}
        />
      )}

      {activeFilter.popupType === 'type2' && (
        <TableFilterPopupPublish2
          isOpen={activeFilter.columnName !== null}
          onClose={handleCloseFilter}
          position={filterPosition}
        />
      )}

      <div className='main_contents_sec'>
        <section className='flex_row_between_center mb-16px'>
          <div className='tab_wrap'>
            <button
              className={`tab-btn ${activeTab === 'tab1' ? 'active' : ''}`}
              onClick={() => handleTabClick('tab1')}
            >
              자재 data
            </button>
            <button
              className={`tab-btn ${activeTab === 'tab2' ? 'active' : ''}`}
              onClick={() => handleTabClick('tab2')}
            >
              검색실패
            </button>
          </div>

          <ul className='material_data_alarm'>
            <li>
              <p>자재 DATA가 업로드 되었습니다.</p>
              <span>홍길동</span>
              <span>2025-10-23 15:00:00</span>
            </li>
            <li>
              <p>자재 DATA가 수정 되었습니다.</p>
              <span>홍길동</span>
              <span>2025-10-23 15:00:00</span>
            </li>
          </ul>
        </section>

        <section className='main_contents'>
          {activeTab === 'tab1' && (
            <>
              <div className='flex_row_between_center mb-14px'>
                <h3 className='title'>
                  자재등록 목록<span className='point'>12</span>건
                  <TotalBtnPublish
                    btnText='엑셀 다운로드'
                    className='grey2 excel me-20px'
                  />
                </h3>
                <div className='flex_row_center g-10px'>
                  <TotalBtnPublish
                    btnText='메뉴얼 다운로드'
                    className='grey2 manual'
                  />
                  <TotalBtnPublish
                    btnText='업로드 양식 다운로드'
                    className='grey2 excel'
                  />
                  <TotalBtnPublish btnText='엑셀 업로드 ' className='color1' />
                </div>
              </div>
              <div className='table_wrap mb-16px'>
                <table className='my_table web_table'>
                  <colgroup>
                    <col style={{ width: '60px' }} />
                    <col style={{ width: '140px' }} />
                    <col style={{ width: '120px' }} />
                    <col style={{ width: '200px' }} />
                    <col style={{ width: '300px' }} />
                    <col style={{ width: '140px' }} />
                    <col style={{ width: '200px' }} />
                    <col style={{ width: '600px' }} />
                    <col style={{ width: '200px' }} />
                    <col style={{ width: '200px' }} />
                    <col style={{ width: '200px' }} />
                    <col style={{ width: '120px' }} />
                    <col style={{ width: '120px' }} />
                    <col style={{ width: '120px' }} />
                    <col style={{ width: '120px' }} />
                    <col style={{ width: '140px' }} />
                    <col style={{ width: '200px' }} />
                    <col style={{ width: '120px' }} />
                    <col style={{ width: '180px' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>No.</th>
                      <th>
                        <div className='th_wrap'>
                          <span>자재구분</span>
                          <button
                            className='filter'
                            onClick={(e) =>
                              handleFilterClick('th1', 'type1', e)
                            }
                          />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>지급구분</span>
                          <button
                            className='filter'
                            onClick={(e) =>
                              handleFilterClick('th2', 'type2', e)
                            }
                          />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>카테고리1</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>카테고리2</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>카테고리3</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>품목</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>규격</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>스펙1</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>스펙2</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>스펙3</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>사이즈</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>단위</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>초기수량</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>지급수량</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>단가</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>거래처</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>수정자</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                      <th>
                        <div className='th_wrap'>
                          <span>수정일시</span>
                          <button className='sort up' />
                          <button className='filter' />
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className='pointer'>
                      <td>1</td>
                      <td>소모자재, 기타</td>
                      <td>미지급</td>
                      <td className='t-left'>FLANGE</td>
                      <td className='t-left'>흑관, SO, FF</td>
                      <td className='t-left'>25A</td>
                      <td className='t-left'>용접 흑관용 플랜지</td>
                      <td className='t-left'>
                        Standard,SPP+Int. PE Lined & Ext. Epoxy Paint,ERW,BE
                      </td>
                      <td>spec1</td>
                      <td>spec2</td>
                      <td>spec3</td>
                      <td>25A</td>
                      <td>M</td>
                      <td>1,000</td>
                      <td className='t-red'>600</td>
                      <td className='t-right'>10,000</td>
                      <td className='t-left'>거래처1</td>
                      <td>홍길동</td>
                      <td>2025-01-01 00:00:00</td>
                    </tr>
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(
                      (item) => (
                        <tr className='pointer'>
                          <td>{item + 2}</td>
                          <td>주자재</td>
                          <td>지급​</td>
                          <td className='t-left'>PIPE, 파이프</td>
                          <td className='t-left'>PIPE, 파이프</td>
                          <td className='t-left'>100A*80A</td>
                          <td className='t-left'>스테인레스</td>
                          <td className='t-left'></td>
                          <td>spec1</td>
                          <td>spec2</td>
                          <td>spec3</td>
                          <td>25A</td>
                          <td>M</td>
                          <td>1,000</td>
                          <td className='0'>700</td>
                          <td className='t-right'>10,000</td>
                          <td className='t-left'>거래처1</td>
                          <td>홍길동</td>
                          <td>2025-01-01 00:00:00</td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              </div>
              <PaginationPublish />
            </>
          )}

          {activeTab === 'tab2' && (
            <>
              <div className='flex_row_between_center mb-14px'>
                <h3 className='title'>
                  검색 실패 목록<span className='point'>12</span>건
                  <TotalBtnPublish
                    btnText='엑셀 다운로드'
                    className='grey2 excel me-20px'
                  />
                </h3>
                <span className='t-primary'>
                  현장용어 차이로 인한 검색 실패를 줄여, 요청 시간을 절약하세요!
                </span>
              </div>
              <div className='table_wrap mb-16px'>
                <table className='my_table web_table'>
                  <colgroup>
                    <col style={{ width: '60px' }} />
                    <col />
                    <col style={{ width: '200px' }} />
                    <col style={{ width: '250px' }} />
                    <col style={{ width: '200px' }} />
                    <col style={{ width: '200px' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>No.</th>
                      <th>검색 실패 문자</th>
                      <th>검색자</th>
                      <th>연락처</th>
                      <th>소속</th>
                      <th>검색일</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      55, 54, 53, 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42,
                      41,
                    ].map((item) => (
                      <tr>
                        <td>{item - 1}</td>
                        <td className='t-left'>SUS304</td>
                        <td>홍길동</td>
                        <td>010-0000-0000</td>
                        <td>A팀</td>
                        <td>2025.09.01</td>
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

export default MaterialRegisterPublish;
