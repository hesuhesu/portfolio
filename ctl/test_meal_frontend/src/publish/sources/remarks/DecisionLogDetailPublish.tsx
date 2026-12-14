const DecisionLogDetailPublish = () => {
  return (
    <>
      <h3 className='title back mb-26px'>
        <button className='back_btn' aria-label='목록으로 돌아가기' />
        판단로그 상세
      </h3>

      <section className='contents_sec maxw-1200px'>
        <div className='contents_header'>
          <p className='c_header_title'>판단로그 상세</p>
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
                  <td>SP-2026-014</td>
                </tr>
                <tr>
                  <th>관련 INV</th>
                  <td>INV-2026-0420-018</td>
                </tr>
                <tr>
                  <th>작성자</th>
                  <td>이수민</td>
                </tr>
                <tr>
                  <th>작성일자</th>
                  <td>2026.05.30</td>
                </tr>
                <tr className='ver_top h-300px'>
                  <th>내용</th>
                  <td>Invoice Line 합계와 시스템 산출 금액 확인 완료</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
};

export default DecisionLogDetailPublish;
