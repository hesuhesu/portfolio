import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const RuleDetailPublish = () => {
  return (
    <>
      <h3 className='title back mb-26px'>
        <button className='back_btn' aria-label='목록으로 돌아가기' />
        공통 룰 관리 상세
      </h3>

      <section className='contents_sec maxw-1200px'>
        <div className='contents_header'>
          <p className='c_header_title'>룰 상세</p>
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
                  <td>Rule_16</td>
                </tr>
                <tr>
                  <th>Condition</th>
                  <td>INV line Total 금액 - INV에 기재된 Total 금액</td>
                </tr>
                <tr>
                  <th>Risk Score</th>
                  <td>1</td>
                </tr>
                <tr>
                  <th>Weight</th>
                  <td>1</td>
                </tr>
                <tr className='ver_top'>
                  <th>상세</th>
                  <td className='ptb-4px'>
                    단가, 수량, 금액 오류 확인 (주문내역 반영)
                  </td>
                </tr>
                <tr className='ver_top'>
                  <th>목적</th>
                  <td className='ptb-4px'>
                    단가, 수량, 금액 오류 확인 (주문내역 반영)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className='flex_end g-10px mt-20px'>
            <TotalBtnPublish btnText='삭제' className='red' />
            <TotalBtnPublish btnText='수정' className='grey1' />
          </div>
        </div>
      </section>
    </>
  );
};

export default RuleDetailPublish;
