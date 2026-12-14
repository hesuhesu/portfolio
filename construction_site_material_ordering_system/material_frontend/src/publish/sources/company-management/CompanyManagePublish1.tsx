import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import PaginationPublish from '../../common/components/pagination/PaginationPublish';
import CustomSelectPublish from '../../common/components/selectbox/CustomSelectPublish';

const CompanyManagePublish1 = () => {
  return (
    <>
      <div className='main_contents_sec'>
        <section className='main_filter mb-16px'>
          <CustomSelectPublish
            options={[
              { value: 'option1', label: '전체' },
              { value: 'option2', label: '활성' },
              { value: 'option3', label: '비활성' },
            ]}
            // onSelect={handleSelect}
            defaultValue='option1'
            className='w-106px'
          />
          <div className='sc_input_wrap w-260px'>
            <input
              type='text'
              className='my_input search_input'
              placeholder='회사명/회사코드/대표자'
            />
            <button className='search-btn-icon' />
          </div>
        </section>

        <section className='main_contents'>
          <div className='flex_row_between_center mb-14px'>
            <h3 className='title'>
              회사 목록<span className='point'>12</span>건
            </h3>
            <TotalBtnPublish btnText='회사 추가' className='color3' />
          </div>
          <div className='table_wrap mb-16px'>
            <table className='my_table web_table'>
              <colgroup>
                <col style={{ width: '70px' }} />
                <col style={{ width: '200px' }} />
                <col style={{ width: '240px' }} />
                <col style={{ width: '200px' }} />
                <col style={{ width: '240px' }} />
                <col style={{ width: '140px' }} />
                <col />
                <col style={{ width: '200px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>회사명</th>
                  <th>회사코드</th>
                  <th>대표자</th>
                  <th>연락처</th>
                  <th>현장 수</th>
                  <th>비고</th>
                  <th>상태</th>
                </tr>
              </thead>
              <tbody>
                <tr className='pointer'>
                  <td>1</td>
                  <td>회사A</td>
                  <td>CO_251013001</td>
                  <td>홍길동</td>
                  <td>010-1234-5678</td>
                  <td>14</td>
                  <td className='t-left'>기타사항</td>
                  <td>
                    <span className='status a'>활성</span>
                  </td>
                </tr>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(
                  (item) => (
                    <tr className='pointer'>
                      <td>{item + 1}</td>
                      <td>회사A</td>
                      <td>CO_251013001</td>
                      <td>홍길동</td>
                      <td>010-1234-5678</td>
                      <td>14</td>
                      <td className='t-left'>기타사항</td>
                      <td>
                        <span className='status b'>비활성</span>
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>

          <PaginationPublish />
        </section>
      </div>
    </>
  );
};

export default CompanyManagePublish1;
