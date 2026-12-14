import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import PaginationPublish from '../../common/components/pagination/PaginationPublish';
import CustomSelectPublish from '../../common/components/selectbox/CustomSelectPublish';

const AccountManagePublish = () => {
  return (
    <>
      <div className='main_contents_sec'>
        <section className='main_filter mb-16px'>
          <CustomSelectPublish
            options={[
              { value: 'option1', label: '대기' },
              { value: 'option2', label: '승인' },
              { value: 'option3', label: '거절' },
            ]}
            // onSelect={handleSelect}
            defaultValue='option1'
            className='w-106px'
          />
        </section>
        <section className='main_contents'>
          <div className='flex_row_between_center mb-14px'>
            <h3 className='title'>
              승인요청 목록<span className='point'>12</span>건
            </h3>
            <div className='flex_row g-8px'>
              <TotalBtnPublish btnText='거절' className='red' />
              <TotalBtnPublish btnText='수락' className='color1' />
            </div>
          </div>
          <div className='table_wrap mb-16px'>
            <table
              className='my_table web_table'
              style={{ minWidth: '1690px' }}
            >
              <colgroup>
                <col style={{ width: '60px' }} />
                <col style={{ width: '60px' }} />
                <col style={{ width: '90px' }} />
                <col style={{ width: '140px' }} />
                <col style={{ width: '90px' }} />
                <col style={{ width: '140px' }} />
                <col style={{ width: '240px' }} />
                <col style={{ width: '140px' }} />
                <col />
                <col style={{ width: '200px' }} />
                <col style={{ width: '180px' }} />
                <col style={{ width: '60px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>
                    <input type='checkbox' className='my_checkbox' />
                  </th>
                  <th>No.</th>
                  <th>요청자</th>
                  <th>회사명</th>
                  <th>대표자</th>
                  <th>사업자 등록번호</th>
                  <th>담당자 이메일</th>
                  <th>연락처</th>
                  <th>주소</th>
                  <th>비고</th>
                  <th>신청일시</th>
                  <th>상태</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <input type='checkbox' className='my_checkbox' />
                  </td>
                  <td>1</td>
                  <td>홍길동</td>
                  <td className='t-left'>지구 건설사</td>
                  <td>손흥민</td>
                  <td>123-45-67890</td>
                  <td>manager1234@gmail.com</td>
                  <td>010-1234-5678</td>
                  <td className='t-left'>서울특별시 금천구 우림 C동 1509호</td>
                  <td className='t-left'>비고내용</td>
                  <td>2025.10.01 12:00:00</td>
                  <td>
                    <span className='status d'>거절</span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <input type='checkbox' className='my_checkbox' />
                  </td>
                  <td>2</td>
                  <td>홍길동</td>
                  <td className='t-left'>지구 건설사</td>
                  <td>손흥민</td>
                  <td>123-45-67890</td>
                  <td>manager1234@gmail.com</td>
                  <td>010-1234-5678</td>
                  <td className='t-left'>서울특별시 금천구 우림 C동 1509호</td>
                  <td className='t-left'>비고내용</td>
                  <td>2025.10.01 12:00:00</td>
                  <td>
                    <span className='status a'>승인</span>
                  </td>
                </tr>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((item) => (
                  <tr>
                    <td>
                      <input type='checkbox' className='my_checkbox' />
                    </td>
                    <td>{item + 3}</td>
                    <td>홍길동</td>
                    <td className='t-left'>지구 건설사</td>
                    <td>손흥민</td>
                    <td>123-45-67890</td>
                    <td>manager1234@gmail.com</td>
                    <td>010-1234-5678</td>
                    <td className='t-left'>
                      서울특별시 금천구 우림 C동 1509호
                    </td>
                    <td className='t-left'>비고내용</td>
                    <td>2025.10.01 12:00:00</td>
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

export default AccountManagePublish;
