import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import DateSinglePicker from '../../common/components/datepicker/DateSinglePicker';

const InstructionsModifyPublish = () => {
  return (
    <>
      <h3 className='title back mb-26px'>
        <button className='back_btn' aria-label='목록으로 돌아가기' />
        업체 지시사항 상세
      </h3>

      <section className='contents_sec maxw-1200px'>
        <div className='contents_header'>
          <p className='c_header_title'>업체 지시사항 상세</p>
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
                    <input type='text' className='my_input' disabled />
                  </td>
                </tr>
                <tr>
                  <th>작성자</th>
                  <td>
                    <input type='text' className='my_input' disabled />
                  </td>
                </tr>
                <tr>
                  <th>작성일자</th>
                  <td>
                    <DateSinglePicker
                      inputClassName='single_date table'
                      disabled
                    />
                  </td>
                </tr>
                <tr>
                  <th>제목</th>
                  <td>
                    <input type='text' className='my_input' />
                  </td>
                </tr>
                <tr className='ver_top'>
                  <th>내용</th>
                  <td className='ptb-4px'>
                    <textarea className='my_textarea board minh-290px' />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className='flex_end g-10px mt-20px'>
            <TotalBtnPublish btnText='취소' className='lightgrey' />
            <TotalBtnPublish btnText='저장' className='color1' />
          </div>
        </div>
      </section>
    </>
  );
};

export default InstructionsModifyPublish;
