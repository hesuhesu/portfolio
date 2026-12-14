import { useState } from 'react';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import DateRangePicker from '../../common/components/datepicker/DateRangePicker';
import PaginationPublish from '../../common/components/pagination/PaginationPublish';

const DailyReportPublish1 = () => {
  const [sort, setSort] = useState<'up' | 'down' | ''>('');

  const toggleSort = () => {
    setSort((prev) => (prev === '' ? 'up' : prev === 'up' ? 'down' : ''));
  };

  return (
    <>
      <h3 className='title mb-26px'>데일리 리포트</h3>

      <div className='flex_row g-20px mb-20px'>
        <section className='contents_sec maxw-628px h-stretch'>
          <div className='contents_header'>
            <p className='c_header_title'>파일 업로드</p>
          </div>
          <div className='contents_sec_main'>
            <article className='file_upload_wrap mb-19px'>
              <span>파일을 업로드하세요.</span>
              <TotalBtnPublish
                btnText='파일 선택'
                className='line h-26px ml-16px'
              />
            </article>
            <div className='flex_row_between'>
              <ul className='flex_row_center_wrap g-10px flex-1 w-100'>
                {/* <li className="upload_file_item w-fit">
                  <span className="file_name">Daily Report_20260427.xlsx</span>
                  <button className="file_del_btn" aria-label="첨부파일 제거" />
                </li> */}
              </ul>
              <div className='flex_end'>
                <TotalBtnPublish btnText='업로드' className='color1' />
              </div>
            </div>
          </div>
        </section>
        <section className='contents_sec h-stretch'>
          <div className='contents_header'>
            <p className='c_header_title'>데일리 리포트 업로드 안내</p>
          </div>
          <div className='contents_sec_main'>
            <div className='flex_row g-50px'>
              <div className='left flex-1'>
                <p className='f-14px t-000 mb-20px'>
                  데일리 리포트 엑셀 파일을 업로드하면, 자동으로 선적서류와의
                  대조 검증을 시작합니다.
                </p>
                <ul className='step_list'>
                  <li>
                    <div className='step_num'>1</div>
                    <div className='flex_col g-6px'>
                      <span className='f-500 f-15px'>엑셀 파일 업로드</span>
                      <p className='f-500 f-12px t-777'>
                        좌측 영역에 Daily Report 엑셀 파일(.xlsx, .xls)을
                        드래그하거나 파일 선택 버튼을 클릭합니다.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className='step_num'>2</div>
                    <div className='flex_col g-6px'>
                      <span className='f-500 f-15px'>
                        데이터 파싱 및 DB저장 후 검증
                      </span>
                      <p className='f-500 f-12px t-777'>
                        업로드된 엑셀 파일의 데이터를 자동으로 파싱하여 시스템
                        DB에 저장하고, 선적서류와 대조검증 합니다.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className='grey_bg h-stretch maxw-337px'>
                <b className='f-700 f-14px t-555 mb-10px'>참고사항</b>
                <ul>
                  <li className='f-14px t-777 lh-140'>
                    • 업로드 가능형식: .xlsx, .xls
                  </li>
                  <li className='f-14px t-777 lh-140'>
                    • Daily Report 양식에 맞는 파일만 업로드 가능
                  </li>
                  <li className='f-14px t-777 lh-140'>
                    • 업로드 후 하단 이력에서 결과를 확인할 수 있습니다.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className='filter_sec mb-20px'>
        <DateRangePicker />
        <article className='filter_contents_wrap'>
          <div className='select-label'>
            <span>검색어</span>
          </div>
          <input
            type='text'
            className='my_input w-240px'
            placeholder='INV No.'
          />
        </article>
        <TotalBtnPublish btnText='검색' className='color2 search' />
      </section>

      <section className='contents_sec'>
        <div className='contents_header'>
          <p className='c_header_title'>Daily Report 목록</p>
        </div>
        <div className='contents_sec_main'>
          <div className='search_result mb-20px'>
            검색 결과 <b>36</b>건
          </div>
          <div className='table_wrap table_border mb-20px'>
            <table className='my_table minw-1500px'>
              <colgroup>
                <col style={{ width: '60px' }} />
                <col style={{ width: '7%' }} />
                <col style={{ width: '6%' }} />
                <col style={{ width: '8%' }} />
                <col style={{ width: '10%' }} />
                <col style={{ width: '19%' }} />
                <col style={{ width: '4.5%' }} />
                <col style={{ width: '4.5%' }} />
                <col style={{ width: '8%' }} />
                <col style={{ width: '10%' }} />
                <col style={{ width: '4.5%' }} />
                <col style={{ width: '7.8%' }} />
                <col style={{ width: '9.6%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th onClick={toggleSort}>
                    No.
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    Delivery No
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    Line No
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    Order No
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    Material No
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    Description
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    Qty
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    UOM
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    UNIT_PRICE
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    EXTENDED_PRICE
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    COO
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    HTS
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                  <th onClick={toggleSort}>
                    TRACK_NUMBER
                    <div className={sort ? `sort ${sort}` : 'sort'} />
                  </th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 10 }).map((_, i) => (
                  <tr key={i} className='pointer'>
                    <td>{i + 1}</td>
                    <td>816255815</td>
                    <td className='t-right'>10</td>
                    <td>3511122079</td>
                    <td>857-200768-001</td>
                    <td className='t-left'>KIT,GAS LINES,STG,CTD</td>
                    <td className='t-right'>2</td>
                    <td>EA</td>
                    <td className='t-right'>21650.84</td>
                    <td className='t-right'>43301.68</td>
                    <td>US</td>
                    <td>8486902040</td>
                    <td>4730222362</td>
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

export default DailyReportPublish1;
