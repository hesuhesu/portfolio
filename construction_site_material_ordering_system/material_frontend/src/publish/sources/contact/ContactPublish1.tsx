import PaginationPublish from '../../common/components/pagination/PaginationPublish';
import CustomSelectPublish from '../../common/components/selectbox/CustomSelectPublish';

const ContactPublish1 = () => {
  return (
    <>
      <div className='main_contents_sec'>
        <section className='main_filter mb-16px'>
          <CustomSelectPublish
            options={[
              { value: 'option1', label: '전체' },
              { value: 'option2', label: '대기' },
              { value: 'option3', label: '완료' },
            ]}
            // onSelect={handleSelect}
            defaultValue='option1'
            className='w-106px'
          />
        </section>

        <section className='main_contents'>
          <h3 className='title mb-20px mt-5px'>
            문의 목록<span className='point'>12</span>건
          </h3>
          <div className='table_wrap mb-16px'>
            <table className='my_table web_table' style={{ minWidth: '100%' }}>
              <colgroup>
                <col style={{ width: '4.10%' }} />
                <col style={{ width: '5.85%' }} />
                <col style={{ width: '9.37%' }} />
                <col style={{ width: '17.56%' }} />
                <col />
                <col style={{ width: '120px' }} />
                <col style={{ width: '80px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>이름</th>
                  <th>연락처</th>
                  <th>이메일</th>
                  <th>내용</th>
                  <th>등록일자</th>
                  <th>상태</th>
                </tr>
              </thead>
              <tbody>
                <tr className='pointer'>
                  <td>1</td>
                  <td>홍길동</td>
                  <td>010-1234-5678</td>
                  <td>honghil@naver.com</td>
                  <td className='t-left'>내용칸입니다.</td>
                  <td>2025.10.27</td>
                  <td>
                    <span className='status c'>완료</span>
                  </td>
                </tr>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((item) => (
                  <tr className='pointer'>
                    <td>{item + 2}</td>
                    <td>홍길동</td>
                    <td>010-1234-5678</td>
                    <td>honghil@naver.com</td>
                    <td className='t-left'>내용칸입니다.</td>
                    <td>2025.10.27</td>
                    <td>
                      <span className='status b'>대기</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <PaginationPublish />
        </section>
      </div>
    </>
  );
};

export default ContactPublish1;
