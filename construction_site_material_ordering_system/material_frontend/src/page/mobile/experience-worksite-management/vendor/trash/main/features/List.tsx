import { useParams } from 'react-router-dom';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import { PaginationMain } from '../../../../../common/components/pagination/PaginationMain';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';

const List = () => {
  const { id } = useParams<{ id: string }>();
  const { goToNavigation } = useGoToNavigation();
  return (
    <>
      <div className='flex_row_between_center mb-14px'>
        <h3 className='title'>
          거래처 목록<span className='point'>12</span>건
        </h3>
        <TotalBtn
          btnText='거래처 추가'
          className='color3'
          onClick={() =>
            goToNavigation(`worksite-management/vendor/create/${id}`, {}, false)
          }
        />
      </div>
      <div className='table_wrap mb-16px'>
        <table className='my_table web_table' style={{ minWidth: '1690px' }}>
          <colgroup>
            <col style={{ width: '70px' }} />
            <col style={{ width: '260px' }} />
            <col style={{ width: '200px' }} />
            <col style={{ width: '200px' }} />
            <col style={{ width: '260px' }} />
            <col style={{ width: '300px' }} />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th>No.</th>
              <th>거래처명</th>
              <th>대표자</th>
              <th>담당자명</th>
              <th>담당 연락처</th>
              <th>담당 이메일</th>
              <th>비고</th>
            </tr>
          </thead>
          <tbody>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((item) => (
              <tr>
                <td>{item + 1}</td>
                <td>거래처A</td>
                <td>홍길동</td>
                <td>김담당</td>
                <td>010-1234-5678</td>
                <td>admin1234@gmail.com</td>
                <td className='t-left'></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <PaginationMain totalCount={0} />
    </>
  );
};

export default List;
