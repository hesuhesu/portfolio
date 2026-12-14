import { useState } from 'react';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import CustomSelectPublish from '../../common/components/selectbox/CustomSelectPublish';

const ShipDocUploadPublish = () => {
  const [activeTab, setActiveTab] = useState<'tab1' | 'tab2'>('tab1');

  return (
    <>
      <h3 className='title mb-26px'>선적서류 업로드(OCR)</h3>

      <div
        className='g-20px'
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 340px' }}
      >
        <div className='flex_col g-20px'>
          <div className='grid_2_wrap g-16px'>
            <CustomSelectPublish
              options={[{ value: 'option1', label: 'LAM RESEARCH' }]}
              defaultValue='option1'
              selectLabel='업체'
            />
            <CustomSelectPublish
              options={[{ value: 'option1', label: '기본 템플릿' }]}
              defaultValue='option1'
              selectLabel='B/L 템플릿'
            />
            <CustomSelectPublish
              options={[{ value: 'option1', label: '기본 템플릿' }]}
              defaultValue='option1'
              selectLabel='P/L 템플릿'
            />
            <CustomSelectPublish
              options={[{ value: 'option1', label: '기본 템플릿' }]}
              defaultValue='option1'
              selectLabel='INV 템플릿'
            />
          </div>
          <section className='contents_sec'>
            <div className='contents_header'>
              <p className='c_header_title'>
                B/L 업로드<span className='tab_count'>3</span>
              </p>
            </div>
            <div className='contents_sec_main'>
              <article className='file_upload_wrap col'>
                <span>파일을 업로드하세요.</span>
                <TotalBtnPublish btnText='파일 선택' className='line h-26px' />
              </article>
            </div>
            <div className='contents_header br_top'>
              <p className='c_header_title'>업로드된 INV + P/L 파일</p>
              <span className='f-14px t-aaa'>최신순</span>
            </div>
            <div className='contents_sec_main'>
              <div className='upload_file_list mb-20px'>
                <article className='file_item flex_row_between_center'>
                  <div className='left flex_row_center g-16px'>
                    <div className='file_type'>PDF</div>
                    <div className='flex_col g-10px'>
                      <b>BL_20260423_KRUS_Container01.pdf</b>
                      <span className='f-14px t-grey2'>
                        1.2MB · 2026-04-27 09:20 · 3p
                      </span>
                    </div>
                  </div>
                  <div className='right flex_row_center g-16px'>
                    <span className='status dot green'>OCR 완료</span>
                    <button className='del_btn' aria-label='파일 제거' />
                  </div>
                </article>
                <article className='file_item flex_row_between_center'>
                  <div className='left flex_row_center g-16px'>
                    <div className='file_type'>PDF</div>
                    <div className='flex_col g-10px'>
                      <b>BL_20260423_KRUS_Container01.pdf</b>
                      <span className='f-14px t-grey2'>
                        1.2MB · 2026-04-27 09:20 · 3p
                      </span>
                    </div>
                  </div>
                  <div className='right flex_row_center g-16px'>
                    <span className='status dot green'>ICR 완료</span>
                    <button className='del_btn' aria-label='파일 제거' />
                  </div>
                </article>
                <article className='file_item flex_row_between_center'>
                  <div className='left flex_row_center g-16px'>
                    <div className='file_type'>PDF</div>
                    <div className='flex_col g-10px'>
                      <b>BL_20260423_KRUS_Container01.pdf</b>
                      <span className='f-14px t-grey2'>
                        1.2MB · 2026-04-27 09:20 · 3p
                      </span>
                    </div>
                  </div>
                  <div className='right flex_row_center g-16px'>
                    <span className='status dot blue'>진행중</span>
                    <button className='del_btn' aria-label='파일 제거' />
                  </div>
                </article>
              </div>

              <div className='flex_row_between_center'>
                <p className='grey_guide'>이 탭에 1건의 OCR 미실행 항목</p>
                <div className='flex_row_center g-10px'>
                  <TotalBtnPublish
                    btnText='새로고침'
                    className='line plr-12px refresh'
                  />
                  <TotalBtnPublish
                    btnText='OCR 실행'
                    className='color1 plr-12px run'
                  />
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className='flex_col'>
          <div className='menu_tab_btn_wrap mb-20px'>
            <button
              className={`tab-btn ${activeTab === 'tab1' ? 'active' : ''}`}
              onClick={() => setActiveTab('tab1')}
            >
              B/L
              <span className='tab_count'>3</span>
            </button>
            <button
              className={`tab-btn ${activeTab === 'tab2' ? 'active' : ''}`}
              onClick={() => setActiveTab('tab2')}
            >
              INV +B/L
              <span className='tab_count'>5</span>
            </button>
          </div>
          <section className='contents_sec'>
            <div className='contents_header'>
              <p className='c_header_title'>미리보기</p>
              <TotalBtnPublish
                btnText='원본 다운로드'
                className='line plr-12px down'
              />
            </div>
            <div className='contents_sec_main'>
              {activeTab === 'tab1' && (
                <>
                  <div className='preview_wrap'>
                    <article className='doc_preview'>
                      <img
                        alt='문서 미리보기'
                        src={`${import.meta.env.VITE_BASE_URL}/assets/images/ship_img1.jpg`}
                      />
                    </article>
                    <div className='preview_bottom'>
                      <span className='f-14px t-grey2'>HDMU2603137291</span>
                      <span className='f-14px t-grey2 t-right'>1/3</span>
                    </div>
                  </div>
                </>
              )}
              {activeTab === 'tab2' && (
                <>
                  <div className='preview_wrap'>
                    <article className='doc_preview'>
                      <img
                        alt='문서 미리보기'
                        src={`${import.meta.env.VITE_BASE_URL}/assets/images/ship_img2.jpg`}
                      />
                    </article>
                    <div className='preview_bottom'>
                      <span className='f-14px t-grey2'>INV-2026-04-0140</span>
                      <span className='f-14px t-grey2 t-right'>1/1</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </section>
        </div>

        <section className='contents_sec'>
          <div className='contents_header'>
            <p className='c_header_title'>추출 데이터</p>
          </div>
          {activeTab === 'tab1' && (
            <>
              <div className='contents_sec_main'>
                <b className='f-14px mb-20px'>송장 정보(INV)</b>
                <div className='grid_2_wrap g-12px glr-10px mb-20px'>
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

                  <label htmlFor='blNo' className='flex_col g-10px col_span_2'>
                    <p className='grid_label'>
                      B/L No (AWB No)<span className='required'>*</span>
                    </p>
                    <input
                      id='blNo'
                      name='blNo'
                      type='text'
                      className='my_input grid_input'
                    />
                  </label>

                  <label htmlFor='weight' className='flex_col g-10px'>
                    <p className='grid_label'>중량 (Weight)</p>
                    <input
                      id='weight'
                      name='weight'
                      type='text'
                      className='my_input grid_input t-right'
                    />
                  </label>

                  <label htmlFor='pieces' className='flex_col g-10px'>
                    <p className='grid_label'>포장 수량 (Pieces)</p>
                    <input
                      id='pieces'
                      name='pieces'
                      type='text'
                      className='my_input grid_input t-right'
                    />
                  </label>

                  <label
                    htmlFor='shipper'
                    className='flex_col g-10px col_span_2'
                  >
                    <p className='grid_label'>Shipper (발송자)</p>
                    <textarea
                      id='shipper'
                      name='shipper'
                      className='my_textarea minh-68px'
                    />
                  </label>

                  <label
                    htmlFor='consignee'
                    className='flex_col g-10px col_span_2'
                  >
                    <p className='grid_label'>Consignee</p>
                    <input
                      id='consignee'
                      name='consignee'
                      type='text'
                      className='my_input grid_input'
                    />
                  </label>
                </div>
                <div className='flex_row_between_center'>
                  <TotalBtnPublish
                    btnText='재추출'
                    className='line plr-12px refresh'
                  />
                  <div className='flex_row_center g-10px'>
                    <TotalBtnPublish btnText='취소' className='lightgrey' />
                    <TotalBtnPublish btnText='저장' className='color1' />
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'tab2' && (
            <>
              <div className='contents_sec_main'>
                <b className='f-14px mb-20px'>송장 정보(INV)</b>
                <div className='grid_2_wrap g-12px glr-10px mb-20px'>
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
                </div>

                <b className='f-14px mb-20px'>포장 명세 (P/L)</b>
                <div className='grid_1_wrap g-12px glr-10px mb-20px'>
                  <label htmlFor='plInvoiceNo' className='flex_col g-10px'>
                    <p className='grid_label'>
                      Invoice No.<span className='required'>*</span>
                    </p>
                    <input
                      id='plInvoiceNo'
                      name='plInvoiceNo'
                      type='text'
                      className='my_input grid_input'
                    />
                  </label>

                  <label htmlFor='plTotalPieces' className='flex_col g-10px'>
                    <p className='grid_label'>Pieces (총 포장 수량)</p>
                    <input
                      id='plTotalPieces'
                      name='plTotalPieces'
                      type='text'
                      className='my_input grid_input'
                    />
                  </label>
                </div>

                <div className='flex_row_between_center'>
                  <TotalBtnPublish
                    btnText='재추출'
                    className='line plr-12px refresh'
                  />
                  <div className='flex_row_center g-10px'>
                    <TotalBtnPublish btnText='취소' className='lightgrey' />
                    <TotalBtnPublish btnText='저장' className='color1' />
                  </div>
                </div>
              </div>
            </>
          )}
          <></>
        </section>
      </div>
    </>
  );
};

export default ShipDocUploadPublish;
