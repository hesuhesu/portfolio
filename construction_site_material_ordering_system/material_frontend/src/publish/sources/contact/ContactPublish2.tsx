import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const ContactPublish2 = () => {
  return (
    <>
      <div className='main_contents_sec'>
        <section className='main_contents'>
          <h3 className='title mb-20px mt-5px'>상세정보</h3>
          <div className='table_wrap mb-16px'>
            <table
              className='my_table web_table col_table c-left'
              style={{ minWidth: '100%' }}
            >
              <colgroup>
                <col style={{ width: '140px' }} />
                <col style={{ width: '' }} />
                <col style={{ width: '140px' }} />
                <col style={{ width: '' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>이름</th>
                  <td>홍길동</td>
                  <th>상태</th>
                  <td>
                    <span className='status m-0 b'>대기</span>
                  </td>
                </tr>
                <tr>
                  <th>연락처</th>
                  <td>SI_251013001</td>
                  <th>등록일자</th>
                  <td>2025.10.27 15:00:00</td>
                </tr>
                <tr>
                  <th>이메일</th>
                  <td colSpan={3}>hogil@naver.com</td>
                </tr>
                <tr>
                  <th>내용</th>
                  <td colSpan={3}></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className='flex_end g-8px'>
            <TotalBtnPublish btnText='완료 처리' className='color3' />
            <TotalBtnPublish btnText='삭제' className='red' />
          </div>
        </section>
      </div>
    </>
  );
};

export default ContactPublish2;
