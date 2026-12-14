/**
 * @file 판단로그 상세 본문
 * @apis GET /api/specials/decision-logs/{id}
 */
import { useParams } from 'react-router-dom';
import { formatCreatedAt } from '../../utils/decisionLogUtils';
import { useDecisionLogDetail } from '../hooks/useDecisionLogDetail';

const List = () => {
  const { id } = useParams<{ id: string }>();
  const { item, isReady } = useDecisionLogDetail(id);

  return (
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
                <td>{isReady ? (item?.logId ?? '-') : '-'}</td>
              </tr>
              <tr>
                <th>관련 INV</th>
                <td>{isReady ? (item?.inv ?? '-') : '-'}</td>
              </tr>
              <tr>
                <th>작성자</th>
                <td>{isReady ? (item?.author ?? '-') : '-'}</td>
              </tr>
              <tr>
                <th>작성일자</th>
                <td>{isReady ? formatCreatedAt(item?.createdAt) : '-'}</td>
              </tr>
              <tr className='ver_top h-300px'>
                <th>내용</th>
                <td>{isReady ? (item?.content ?? '-') : '-'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default List;
