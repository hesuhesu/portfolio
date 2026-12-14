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
import DateRangePicker from '../../common/components/datepicker/DateRangePicker';
import DateSinglePicker from '../../common/components/datepicker/DateSinglePicker';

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
          options={[{ value: 'option1', label: '문자열' }]}
          defaultValue='option1'
          className='h-32px br-ee'
        />
      </td>
      <td>
        <input type='text' className='my_input' placeholder='비고' />
      </td>
      <td>
        <button className='trash_icon' aria-label={`${row.id}행 삭제`} />
      </td>
    </tr>
  );
};

const VendorsRegisterPublish = () => {
  const [activeTab, setActiveTab] = useState<
    'tab1' | 'tab2' | 'tab3' | 'tab4' | 'tab5'
  >('tab1');
  const [sort, setSort] = useState<'up' | 'down' | ''>('');

  const toggleSort = () => {
    setSort((prev) => (prev === '' ? 'up' : prev === 'up' ? 'down' : ''));
  };

  const [ocrRows, setOcrRows] = useState<OcrColumnRow[]>(
    Array.from({ length: 1 }).map((_, i) => ({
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
                        <div className='pd-20px grid_1_wrap g-20px'>
                          <div className='flex_col g-10px'>
                            <p className='grid_label'>문서 유형</p>
                            <CustomSelectPublish
                              options={[{ value: 'option1', label: '선택' }]}
                              defaultValue='option1'
                              className='h-36px br-dc'
                              placeholder='선택'
                            />
                          </div>
                          <label className='flex_col g-10px'>
                            <p className='grid_label'>템플릿명</p>
                            <input
                              type='text'
                              className='my_input grid_input'
                            />
                          </label>
                          <label className='flex_col g-10px'>
                            <p className='grid_label'>설명</p>
                            <input
                              type='text'
                              className='my_input grid_input'
                              placeholder='템플릿 용도/특이사항'
                            />
                          </label>
                        </div>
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
                                <tr>
                                  <td colSpan={5}>추출할 컬럼을 추가하세요.</td>
                                </tr>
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
                      <p className='c_header_title'>품목 등록</p>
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
                      <div className='table_wrap table_border'>
                        <table className='my_table col_table'>
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>품번</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                            <tr>
                              <th>품명</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                            <tr>
                              <th>HS</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                            <tr>
                              <th>상태</th>
                              <td>
                                <CustomSelectPublish
                                  options={[
                                    { value: 'option1', label: '활성' },
                                  ]}
                                  defaultValue='option1'
                                  className='w-250px h-32px br-ee'
                                />
                              </td>
                            </tr>
                            <tr>
                              <th>비고</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div className='flex_row_between_center mt-20px'>
                        <TotalBtnPublish btnText='목록' className='line2' />
                        <div className='flex_row_center g-10px'>
                          <TotalBtnPublish
                            btnText='취소'
                            className='lightgrey'
                          />
                          <TotalBtnPublish btnText='저장' className='color1' />
                        </div>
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
                      <p className='c_header_title'>판단로그 등록</p>
                    </div>
                    <div className='contents_sec_main'>
                      <div className='table_wrap table_border'>
                        <table className='my_table col_table'>
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>판단로그 ID</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                            <tr>
                              <th>관련 INV</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                            <tr>
                              <th>작성자</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                            <tr>
                              <th>작성일</th>
                              <td>
                                <DateSinglePicker inputClassName='single_date table' />
                              </td>
                            </tr>
                            <tr>
                              <th>내용</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div className='flex_row_between_center mt-20px'>
                        <TotalBtnPublish btnText='목록' className='line2' />
                        <div className='flex_row_center g-10px'>
                          <TotalBtnPublish
                            btnText='취소'
                            className='lightgrey'
                          />
                          <TotalBtnPublish btnText='저장' className='color1' />
                        </div>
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
                      <p className='c_header_title'>업체 요청사항 등록</p>
                    </div>
                    <div className='contents_sec_main'>
                      <div className='table_wrap table_border'>
                        <table className='my_table col_table'>
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>지시사항 ID</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                            <tr>
                              <th>작성자</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                            <tr>
                              <th>작성일</th>
                              <td>
                                <DateSinglePicker inputClassName='single_date table' />
                              </td>
                            </tr>
                            <tr>
                              <th>제목</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                            <tr>
                              <th>내용</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div className='flex_row_between_center mt-20px'>
                        <TotalBtnPublish btnText='목록' className='line2' />
                        <div className='flex_row_center g-10px'>
                          <TotalBtnPublish
                            btnText='취소'
                            className='lightgrey'
                          />
                          <TotalBtnPublish btnText='저장' className='color1' />
                        </div>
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
                      <p className='c_header_title'>룰 등록</p>
                    </div>
                    <div className='contents_sec_main'>
                      <div className='table_wrap table_border'>
                        <table className='my_table col_table'>
                          <colgroup>
                            <col style={{ width: '140px' }} />
                            <col />
                          </colgroup>
                          <tbody>
                            <tr>
                              <th>Rule ID</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                            <tr>
                              <th>Risk Score</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                            <tr>
                              <th>Condition</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                            <tr>
                              <th>Weight</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                            <tr>
                              <th>상세</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                            <tr>
                              <th>목적</th>
                              <td>
                                <input type='text' className='my_input' />
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div className='flex_row_between_center mt-20px'>
                        <TotalBtnPublish btnText='목록' className='line2' />
                        <div className='flex_row_center g-10px'>
                          <TotalBtnPublish
                            btnText='취소'
                            className='lightgrey'
                          />
                          <TotalBtnPublish btnText='저장' className='color1' />
                        </div>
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

export default VendorsRegisterPublish;
