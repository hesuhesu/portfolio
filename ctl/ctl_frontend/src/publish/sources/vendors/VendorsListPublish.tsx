import { useState } from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from '@dnd-kit/sortable';
import {
  restrictToVerticalAxis,
  restrictToParentElement,
} from '@dnd-kit/modifiers';
import { CSS } from '@dnd-kit/utilities';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import CustomSelectPublish from '../../common/components/selectbox/CustomSelectPublish';
import PaginationPublish from '../../common/components/pagination/PaginationPublish';
import DateRangePicker from '../../common/components/datepicker/DateRangePicker';

interface OcrColumnRow {
  id: string;
}

const OcrColumnRowItem = ({ row }: { row: OcrColumnRow }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: row.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    position: isDragging ? 'relative' : undefined,
    zIndex: isDragging ? 1 : undefined,
  };

  return (
    <tr ref={setNodeRef} style={style}>
      <td>
        {/* listeners/attributes를 핸들(dnd_icon)에만 붙여 이 아이콘으로만 드래그 */}
        <div
          className='dnd_icon'
          {...attributes}
          {...listeners}
          style={{ cursor: 'grab', touchAction: 'none' }}
          aria-label='행 순서 이동'
        />
      </td>
      <td>
        <input type='text' className='my_input' />
      </td>
      <td>
        <CustomSelectPublish
          options={[{ value: 'option1', label: '전체' }]}
          defaultValue='option1'
          className='h-32px br-ee'
        />
      </td>
      <td>
        <input type='text' className='my_input' />
      </td>
      <td>
        <button className='trash_icon' aria-label={`${row.id}행 삭제`} />
      </td>
    </tr>
  );
};

const VendorsListPublish = () => {
  const [activeTab, setActiveTab] = useState<
    'tab1' | 'tab2' | 'tab3' | 'tab4' | 'tab5'
  >('tab1');
  const [sort, setSort] = useState<'up' | 'down' | ''>('');

  const toggleSort = () => {
    setSort((prev) => (prev === '' ? 'up' : prev === 'up' ? 'down' : ''));
  };

  const [ocrRows, setOcrRows] = useState<OcrColumnRow[]>(
    Array.from({ length: 20 }).map((_, i) => ({
      id: `row-${i}`,
    })),
  );

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setOcrRows((items) => {
      const oldIndex = items.findIndex((i) => i.id === active.id);
      const newIndex = items.findIndex((i) => i.id === over.id);
      return arrayMove(items, oldIndex, newIndex);
    });
  };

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
              {activeTab === 'tab1' && (
                <>
                  <section
                    className='contents_sec border'
                    style={{
                      display: 'grid',
                      gridTemplateColumns:
                        'minmax(150px, min(340px, 28.4%)) minmax(0, 1fr)',
                    }}
                  >
                    <div className='left temp_list'>
                      <div className='contents_header'>
                        <p className='c_header_title'>템플릿 목록</p>
                        <TotalBtnPublish
                          btnText='+ 추가'
                          className='color1 plr-12px'
                        />
                      </div>
                      <div className='contents_sec_main pd-0px'>
                        <ul className='vendors_list scroll maxh-617px'>
                          <li className='vendors_item active'>
                            <div className='flex_col g-6px'>
                              <b className='f-700 temp_ico'>
                                수입 INVOICE 기본 템플릿
                              </b>
                              <p className='f-12px lh-140 t-grey'>
                                INVOICE · 7개 컬럼
                              </p>
                            </div>
                          </li>
                          <li className='vendors_item'>
                            <div className='flex_col g-6px'>
                              <b className='f-700 temp_ico'>
                                PACKING LIST 템플릿
                              </b>
                              <p className='f-12px lh-140 t-grey'>
                                P/L · 4개 털럼
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className='right b-left'>
                      <div className='contents_header'>
                        <p className='c_header_title'>템플릿 정보</p>
                        <TotalBtnPublish btnText='삭제' className='red' />
                      </div>
                      <div className='contents_sec_main pd-0px'>
                        <div className='temp_info'>
                          <span>INVOICE · 7개 컬럼</span>
                          <b>수입 INVOICE 기본 템플릿</b>
                          <p>수입 인보이스 OCR 추출용 기초 컬럼 정의.</p>
                        </div>
                      </div>
                      <div className='contents_header'>
                        <p className='c_header_title'>OCR 추출 컬럼</p>
                        <TotalBtnPublish
                          btnText='+ 컬럼 추가'
                          className='color1 plr-12px'
                        />
                      </div>
                      <div className='contents_sec_main'>
                        <div className='table_wrap table_border maxh-446px'>
                          <DndContext
                            sensors={sensors}
                            collisionDetection={closestCenter}
                            onDragEnd={handleDragEnd}
                            modifiers={[
                              restrictToVerticalAxis,
                              restrictToParentElement,
                            ]}
                          >
                            <table className='my_table minw-420px'>
                              <colgroup>
                                <col style={{ width: '42px' }} />
                                <col style={{ width: '34.6%' }} />
                                <col style={{ width: '160px' }} />
                                <col style={{ width: '34.6%' }} />
                                <col style={{ width: '50px' }} />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th></th>
                                  <th onClick={toggleSort}>
                                    표시명
                                    <div
                                      className={sort ? `sort ${sort}` : 'sort'}
                                    />
                                  </th>
                                  <th onClick={toggleSort}>
                                    데이터 유형
                                    <div
                                      className={sort ? `sort ${sort}` : 'sort'}
                                    />
                                  </th>
                                  <th onClick={toggleSort}>
                                    비고
                                    <div
                                      className={sort ? `sort ${sort}` : 'sort'}
                                    />
                                  </th>
                                  <th>삭제</th>
                                </tr>
                              </thead>
                              <tbody>
                                <SortableContext
                                  items={ocrRows.map((r) => r.id)}
                                  strategy={verticalListSortingStrategy}
                                >
                                  {ocrRows.map((row) => (
                                    <OcrColumnRowItem key={row.id} row={row} />
                                  ))}
                                </SortableContext>
                              </tbody>
                            </table>
                          </DndContext>
                        </div>
                      </div>
                    </div>
                  </section>
                </>
              )}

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
                      <p className='c_header_title'>품목 목록</p>
                      <div className='flex_row_center g-10px'>
                        <TotalBtnPublish
                          btnText='엑셀 업로드'
                          className='line upload plr-12px'
                        />
                        <TotalBtnPublish
                          btnText='+ Part 등록'
                          className='color1 plr-12px'
                        />
                      </div>
                    </div>
                    <div className='contents_sec_main'>
                      <div className='search_result mb-20px'>
                        검색 결과 <b>36</b>건
                      </div>
                      <div className='table_wrap table_border mb-20px'>
                        <table className='my_table minw-820px'>
                          <colgroup>
                            <col style={{ width: '60px' }} />
                            <col style={{ width: '14%' }} />
                            <col style={{ width: '29%' }} />
                            <col style={{ width: '12%' }} />
                            <col style={{ width: '13%' }} />
                            <col style={{ width: '100px' }} />
                            <col style={{ width: '18%' }} />
                          </colgroup>
                          <thead>
                            <tr>
                              <th onClick={toggleSort}>
                                No.
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                품번
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                품명
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                HS
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                최신 업데이트 일자
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                상태
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                비고
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {Array.from({ length: 10 }).map((_, i) => (
                              <tr key={i} className='pointer'>
                                <td>{i + 1}</td>
                                <td className='t-left'>61-422138-00</td>
                                <td className='t-left'>
                                  CNTRLR,DIOC 0,TOP PLATE,AMP-DS
                                </td>
                                <td>8537.10.5090</td>
                                <td>2026.06.02 12:08</td>
                                <td>
                                  {i % 2 === 0 && (
                                    <span className='status dot green'>
                                      활성
                                    </span>
                                  )}
                                  {i % 2 === 1 && (
                                    <span className='status dot red2'>
                                      비활성
                                    </span>
                                  )}
                                </td>
                                <td className='t-left'>전자제어장치 상판</td>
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
                      <p className='c_header_title'>판단로그 목록</p>
                    </div>
                    <div className='contents_sec_main'>
                      <div className='search_result mb-20px'>
                        검색 결과 <b>36</b>건
                      </div>
                      <div className='table_wrap table_border mb-20px'>
                        <table className='my_table minw-670px'>
                          <colgroup>
                            <col style={{ width: '70px' }} />
                            <col style={{ width: '13.7%' }} />
                            <col style={{ width: '41%' }} />
                            <col style={{ width: '17.2%' }} />
                            <col style={{ width: '10.3%' }} />
                            <col style={{ width: '12%' }} />
                          </colgroup>
                          <thead>
                            <tr>
                              <th onClick={toggleSort}>
                                No.
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                판단로그 ID
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                내용
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                관련 INV
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                작성자
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                작성일자
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {Array.from({ length: 10 }).map((_, i) => (
                              <tr key={i} className='pointer'>
                                <td>{i + 1}</td>
                                <td className='t-left'>SP-2026-001</td>
                                <td className='t-left'>
                                  CNTRLR,DIOC 0,TOP PLATE,AMP-DS
                                </td>
                                <td className='t-left'>INV-2026-0420-018</td>
                                <td>이수민</td>
                                <td>2026-05-22</td>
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
                      <p className='c_header_title'>업체 요청사항 목록</p>
                      <TotalBtnPublish
                        btnText='+ 등록'
                        className='color1 plr-12px'
                      />
                    </div>
                    <div className='contents_sec_main'>
                      <div className='search_result mb-20px'>
                        검색 결과 <b>36</b>건
                      </div>
                      <div className='table_wrap table_border mb-20px'>
                        <table className='my_table minw-670px'>
                          <colgroup>
                            <col style={{ width: '70px' }} />
                            <col style={{ width: '13.7%' }} />
                            <col style={{ width: '58%' }} />
                            <col style={{ width: '10.3%' }} />
                            <col style={{ width: '12%' }} />
                          </colgroup>
                          <thead>
                            <tr>
                              <th onClick={toggleSort}>
                                No.
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                지시사항 ID
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                제목
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                작성자
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                작성일자
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {Array.from({ length: 10 }).map((_, i) => (
                              <tr key={i} className='pointer'>
                                <td>{i + 1}</td>
                                <td className='t-left'>SP-2026-001</td>
                                <td className='t-left'>
                                  원산지 표기 통일 요청
                                </td>
                                <td>이수민</td>
                                <td>2026-05-22</td>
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
                      <p className='c_header_title'>룰 목록</p>
                      <TotalBtnPublish
                        btnText='+ 등록'
                        className='color1 plr-12px'
                      />
                    </div>
                    <div className='contents_sec_main'>
                      <div className='search_result mb-20px'>
                        검색 결과 <b>36</b>건
                      </div>
                      <div className='table_wrap table_border mb-20px'>
                        <table className='my_table minw-670px'>
                          <colgroup>
                            <col style={{ width: '70px' }} />
                            <col style={{ width: '33.6%' }} />
                            <col style={{ width: '8.6%' }} />
                            <col style={{ width: '8.6%' }} />
                            <col style={{ width: '21.5%' }} />
                            <col style={{ width: '21.5%' }} />
                          </colgroup>
                          <thead>
                            <tr>
                              <th onClick={toggleSort}>
                                No.
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                Condition
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                RiskScore
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                Weight
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                상세
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                              <th onClick={toggleSort}>
                                목적
                                <div
                                  className={sort ? `sort ${sort}` : 'sort'}
                                />
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {Array.from({ length: 10 }).map((_, i) => (
                              <tr key={i} className='pointer'>
                                <td>{i + 1}</td>
                                <td className='t-left'>
                                  <div className='badge grey2 mr-8px'>공통</div>
                                  B/L - PL CT 수량 일치 여부 확인
                                </td>
                                <td className='t-right'>1</td>
                                <td className='t-right'>1</td>
                                <td className='t-left'>
                                  인보이스 누락 여부 확인
                                </td>
                                <td className='t-left'>
                                  인보이스 누락 여부 확인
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
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default VendorsListPublish;
