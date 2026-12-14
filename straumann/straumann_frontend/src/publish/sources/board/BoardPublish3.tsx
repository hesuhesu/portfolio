import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import PaginationPublish from '../../common/components/pagination/PaginationPublish';

const BoardPublish3 = () => {
  return (
    <>
      <h3 className='title'>게시판</h3>
      <section className='main_contents'>
        <div className='flex_row_between'>
          <div className='sub_title_sec'>
            <h5 className='sub_title'>목록</h5>
            <p className='total mb-10px'>
              검색기록 <b className='point'>20</b>건
            </p>
          </div>
          <TotalBtnPublish className='black' btnText='+ 게시글 등록' />
        </div>
        <table className='my_table web mb-20px'>
          <colgroup>
            <col style={{ width: '70px' }} />
            <col style={{ width: '50%' }} />
          </colgroup>
          <thead>
            <tr>
              <th>No.</th>
              <th>제목</th>
              <th>첨부</th>
              <th>작성자</th>
              <th>작성일자</th>
              <th>조회수</th>
            </tr>
          </thead>
          <tbody>
            <tr className='pointer'>
              <td>1</td>
              <td className='t-left'>임플란트 시술 전 꼭 알아야 할 사항</td>
              <td>
                <div className='table_file' />
              </td>
              <td>통합관리자</td>
              <td>2026.01.12</td>
              <td>235</td>
            </tr>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((item) => (
              <tr className='pointer' key={item}>
                <td>{item + 2}</td>
                <td className='t-left'>임플란트 시술 전 꼭 알아야 할 사항</td>
                <td>
                  <div className='table_file active' />
                </td>
                <td>통합관리자</td>
                <td>2026.01.12</td>
                <td>235</td>
              </tr>
            ))}
          </tbody>
        </table>

        <PaginationPublish />
      </section>
    </>
  );
};

export default BoardPublish3;
