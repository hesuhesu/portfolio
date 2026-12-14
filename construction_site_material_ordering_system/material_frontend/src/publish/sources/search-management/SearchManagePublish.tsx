import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import PaginationPublish from '../../common/components/pagination/PaginationPublish';

const SearchManagePublish = () => {
  return (
    <>
      <div className='main_contents_sec'>
        <section className='main_contents'>
          <h3 className='title mb-14px'>
            검색 실패 목록<span className='point'>12</span>건
            <TotalBtnPublish
              btnText='엑셀 다운로드'
              className='grey2 excel me-20px'
            />
          </h3>
          <div className='table_wrap mb-16px'>
            <table className='my_table web_table'>
              <colgroup>
                <col style={{ width: '60px' }} />
                <col />
                <col style={{ width: '200px' }} />
                <col style={{ width: '250px' }} />
                <col style={{ width: '200px' }} />
                <col style={{ width: '200px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>검색 실패 문자</th>
                  <th>검색자</th>
                  <th>연락처</th>
                  <th>현장코드</th>
                  <th>검색일</th>
                </tr>
              </thead>
              <tbody>
                {[
                  55, 54, 53, 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41,
                ].map((item) => (
                  <tr>
                    <td>{item - 1}</td>
                    <td className='t-left'>SUS304</td>
                    <td>홍길동</td>
                    <td>010-0000-0000</td>
                    <td>25001A</td>
                    <td>2025.09.01</td>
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

export default SearchManagePublish;
