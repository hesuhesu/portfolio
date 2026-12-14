import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const InstructionsDetailPublish = () => {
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
                  <td>SP-2026-014</td>
                </tr>
                <tr>
                  <th>작성자</th>
                  <td>이수민</td>
                </tr>
                <tr>
                  <th>작성일자</th>
                  <td>2026.05.30</td>
                </tr>
                <tr>
                  <th>제목</th>
                  <td>원산지 표기 통일 요청​</td>
                </tr>
                <tr className='ver_top h-300px'>
                  <th>내용</th>
                  <td>
                    원산지 표기 형식을 국가 코드 기준으로 통일하도록
                    요청했습니다.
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

export default InstructionsDetailPublish;
