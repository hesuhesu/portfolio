import { useState } from 'react';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import CustomSelectPublish from '../../common/components/selectbox/CustomSelectPublish';
import PaginationPublish from '../../common/components/pagination/PaginationPublish';

const ShipDocListPublish = () => {
  const [activeTab, setActiveTab] = useState<'tab1' | 'tab2' | 'tab3' | 'tab4'>(
    'tab1',
  );
  const [activeDetailTab, setActiveDetailTab] = useState<
    'tab1' | 'tab2' | 'tab3'
  >('tab1');

  const [sort, setSort] = useState<'up' | 'down' | ''>('');

  const toggleSort = () => {
    setSort((prev) => (prev === '' ? 'up' : prev === 'up' ? 'down' : ''));
  };

  return (
    <>
      <h3 className='title mb-26px'>선적서류 내역</h3>
      <section className='filter_sec mb-20px'>
        <CustomSelectPublish
          options={[{ value: 'option1', label: '1개월' }]}
          defaultValue='option1'
          className='w-160px'
          selectLabel='기간'
        />
        <CustomSelectPublish
          options={[{ value: 'option1', label: '전체' }]}
          defaultValue='option1'
          className='w-195px'
          selectLabel='OCR 상태'
        />
        <TotalBtnPublish btnText='검색' className='color2 search' />
      </section>

      <div
        className='g-20px'
        style={{ display: 'grid', gridTemplateColumns: '760px 82fr' }}
      >
        <section className='contents_sec'>
          <div className='contents_header'>
            <p className='c_header_title'>업로드 목록</p>
          </div>
          <div className='contents_sec_main plr-0px pt-15px pb-20px'>
            <div className='menu_tab_btn_wrap mb-20px'>
              <button
                className={`tab-btn ${activeTab === 'tab1' ? 'active' : ''}`}
                onClick={() => setActiveTab('tab1')}
              >
                전체
              </button>
              <button
                className={`tab-btn ${activeTab === 'tab2' ? 'active' : ''}`}
                onClick={() => setActiveTab('tab2')}
              >
                B/L
              </button>
              <button
                className={`tab-btn ${activeTab === 'tab3' ? 'active' : ''}`}
                onClick={() => setActiveTab('tab3')}
              >
                Invoice
              </button>
              <button
                className={`tab-btn ${activeTab === 'tab4' ? 'active' : ''}`}
                onClick={() => setActiveTab('tab4')}
              >
                P/L
              </button>
            </div>

            <div className='plr-20px'>
              {/* 업로드 목록 전체 tab */}
              <div className='search_result mb-20px'>
                검색 결과 <b>36</b>건
              </div>
              {activeTab === 'tab1' && (
                <>
                  <div className='table_wrap table_border mb-20px'>
                    <table className='my_table'>
                      <colgroup>
                        <col style={{ width: '60px' }} />
                        <col style={{ width: '105px' }} />
                        <col style={{ width: '85px' }} />
                        <col style={{ width: '145px' }} />
                        <col style={{ width: '160px' }} />
                        <col style={{ width: '160px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th onClick={toggleSort}>
                            No.
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                          <th onClick={toggleSort}>
                            업로드일
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                          <th onClick={toggleSort}>
                            문서 종류
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                          <th onClick={toggleSort}>
                            파일명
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
                        </tr>
                      </thead>
                      <tbody>
                        {Array.from({ length: 15 }).map((_, i) => (
                          <tr key={i} className='pointer'>
                            <td>{i + 1}</td>
                            <td>2026.04.27</td>
                            <td>Invoice</td>
                            <td>
                              <div className='file_name icon'>
                                <span className='file_name__text'>
                                  BL_20260423_KRUS_Container
                                </span>
                              </div>
                            </td>
                            <td>INV-2026-04-0142</td>
                            <td>MOLU2603140025</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className='contents_bottom_wrap'>
                    <PaginationPublish />
                  </div>
                </>
              )}

              {/* 업로드 목록 B/L tab */}
              {activeTab === 'tab2' && (
                <>
                  <div className='table_wrap table_border mb-20px'>
                    <table className='my_table'>
                      <colgroup>
                        <col style={{ width: '55px' }} />
                        <col style={{ width: '105px' }} />
                        <col style={{ width: '85px' }} />
                        <col style={{ width: '65px' }} />
                        <col style={{ width: '160px' }} />
                        <col style={{ width: '155px' }} />
                        <col style={{ width: '90px' }} />
                      </colgroup>
                      <thead>
                        <tr>
                          <th onClick={toggleSort}>
                            No.
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                          <th onClick={toggleSort}>
                            업로드일
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                          <th onClick={toggleSort}>
                            문서 종류
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                          <th className='plr-0px' onClick={toggleSort}>
                            파일명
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
                          <th className='plr-0px' onClick={toggleSort}>
                            잔여 보관일
                            <div className={sort ? `sort ${sort}` : 'sort'} />
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <tr key={i} className='pointer'>
                            <td>{i + 1}</td>
                            <td>2026.04.27</td>
                            <td>Invoice</td>
                            <td className='plr-10px'>
                              <div className='file_name icon'>
                                <span className='file_name__text'>
                                  BL_20260423_KRUS_Container
                                </span>
                              </div>
                            </td>
                            <td>INV-2026-04-0142</td>
                            <td>MOLU2603140025</td>
                            <td>
                              <span className='status red2'>D-DAY</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className='contents_bottom_wrap'>
                    <PaginationPublish />
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        <section className='contents_sec'>
          <div className='contents_header'>
            <p className='c_header_title'>선적 서류 업로드 상세</p>
          </div>
          <div className='contents_sec_main plr-0px pt-15px pb-20px'>
            <div className='menu_tab_btn_wrap mb-20px'>
              <button
                className={`tab-btn ${activeDetailTab === 'tab1' ? 'active' : ''}`}
                onClick={() => setActiveDetailTab('tab1')}
              >
                B/L
              </button>
              <button
                className={`tab-btn ${activeDetailTab === 'tab2' ? 'active' : ''}`}
                onClick={() => setActiveDetailTab('tab2')}
              >
                Invoice
              </button>
              <button
                className={`tab-btn ${activeDetailTab === 'tab3' ? 'active' : ''}`}
                onClick={() => setActiveDetailTab('tab3')}
              >
                P/L
              </button>
            </div>

            <div className='plr-20px flex_row g-20px'>
              <div className='preview_wrap maxw-460px'>
                <article className='doc_preview'>
                  <img
                    alt='문서 미리보기'
                    src={`${import.meta.env.VITE_BASE_URL}/assets/images/ship_img2.jpg`}
                    width={420}
                  />
                </article>
                <div className='preview_bottom'>
                  <span className='f-14px t-grey2'>HDMU2603137291</span>
                  <span className='f-14px t-grey2 t-right'>1/3</span>
                </div>
              </div>
              <div className='flex_col'>
                <b className='f-14px mb-20px'>추출 데이터</b>
                <div className='grid_2_wrap g-12px glr-10px minw-300px'>
                  <label
                    htmlFor='invoiceNo'
                    className='flex_col g-10px col_span_2'
                  >
                    <p className='grid_label'>
                      Invoice No.<span className='required'>*</span>
                    </p>
                    <input
                      id='invoiceNo'
                      name='invoiceNo'
                      type='text'
                      className='my_input grid_input'
                    />
                  </label>

                  <label
                    htmlFor='materialNo'
                    className='flex_col g-10px col_span_2'
                  >
                    <p className='grid_label'>Material No (Part Number)</p>
                    <input
                      id='materialNo'
                      name='materialNo'
                      type='text'
                      className='my_input grid_input'
                    />
                  </label>

                  <label htmlFor='quantity' className='flex_col g-10px'>
                    <p className='grid_label'>Quantity</p>
                    <input
                      id='quantity'
                      name='quantity'
                      type='text'
                      className='my_input grid_input t-right'
                    />
                  </label>

                  <label htmlFor='uom' className='flex_col g-10px'>
                    <p className='grid_label'>UOM</p>
                    <input
                      id='uom'
                      name='uom'
                      type='text'
                      className='my_input grid_input t-right'
                    />
                  </label>

                  <label htmlFor='unitPrice' className='flex_col g-10px'>
                    <p className='grid_label'>Unit Price</p>
                    <input
                      id='unitPrice'
                      name='unitPrice'
                      type='text'
                      className='my_input grid_input t-right'
                    />
                  </label>

                  <label htmlFor='extendedPrice' className='flex_col g-10px'>
                    <p className='grid_label'>Extended Price (금액)</p>
                    <input
                      id='extendedPrice'
                      name='extendedPrice'
                      type='text'
                      className='my_input grid_input t-right'
                    />
                  </label>

                  <label htmlFor='coo' className='flex_col g-10px col_span_2'>
                    <p className='grid_label'>COO (원산지)</p>
                    <input
                      id='coo'
                      name='coo'
                      type='text'
                      className='my_input grid_input'
                    />
                  </label>

                  <label
                    htmlFor='invoiceTotal'
                    className='flex_col g-10px col_span_2'
                  >
                    <p className='grid_label'>Invoice Total</p>
                    <input
                      id='invoiceTotal'
                      name='invoiceTotal'
                      type='text'
                      className='my_input grid_input t-right'
                    />
                  </label>

                  <label
                    htmlFor='hsCode'
                    className='flex_col g-10px col_span_2'
                  >
                    <p className='grid_label'>HS코드</p>
                    <input
                      id='hsCode'
                      name='hsCode'
                      type='text'
                      className='my_input grid_input'
                    />
                  </label>
                  <label
                    htmlFor='exporter'
                    className='flex_col g-10px col_span_2'
                  >
                    <p className='grid_label'>Exporter (회사명)</p>
                    <input
                      id='exporter'
                      name='exporter'
                      type='text'
                      className='my_input grid_input'
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ShipDocListPublish;
