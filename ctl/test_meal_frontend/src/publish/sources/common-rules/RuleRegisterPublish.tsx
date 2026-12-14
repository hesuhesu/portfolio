import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const RuleRegisterPublish = () => {
  return (
    <>
      <h3 className='title back mb-26px'>
        <button className='back_btn' aria-label='목록으로 돌아가기' />
        공통 룰 관리 등록
      </h3>

      <section className='contents_sec maxw-1200px'>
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
                  <th>Condition</th>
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
                  <th>Weight</th>
                  <td>
                    <input type='text' className='my_input' />
                  </td>
                </tr>
                <tr className='ver_top'>
                  <th>상세</th>
                  <td className='ptb-4px'>
                    <textarea className='my_textarea board minh-72px' />
                  </td>
                </tr>
                <tr className='ver_top'>
                  <th>목적</th>
                  <td className='ptb-4px'>
                    <textarea className='my_textarea board minh-72px' />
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

export default RuleRegisterPublish;
