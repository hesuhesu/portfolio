import { useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../common/components/EmptyTr';
import { PaginationMain } from '../../../../common/components/pagination/PaginationMain';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { jwtInfo } from '../../../../common/state';
import { canAdminMutate } from '../../../../common/utils/role';
import {
  GetBoardApiForm,
  GetBoardForm,
  GetBoardFormList,
} from '../../../../interfaces/게시판';

const List = ({
  getBoard,
  searchParams,
}: {
  getBoard: GetBoardForm;
  searchParams: GetBoardApiForm;
}) => {
  const qc = useQueryClient();
  const jwt = useAtomValue(jwtInfo);
  const { goToNavigation } = useGoToNavigation();

  const handleBoardRegister = () => goToNavigation('board/register', {}, false);

  // const handleDetail = (item: GetBoardFormList) =>
  //   goToNavigation(`board/detail/${item.id}`, {}, false)
  // const handleDetail = async (item: GetBoardFormList) => {
  const handleDetail = async (item: GetBoardFormList) => {
    // await qc.prefetchQuery({
    //   queryKey: ['getBoardId', { id: item.id }],
    //   queryFn: () => getBoardIdApi({ id: Number(item.id) }),
    // });

    goToNavigation(`board/detail/${item.id}`, {}, false);
  };

  return (
    <>
      <section className='main_contents'>
        <div className='flex_row_between'>
          <div className='sub_title_sec'>
            <h5 className='sub_title'>목록</h5>
            <p className='total mb-10px'>
              검색기록 <b className='point'>{getBoard?.totalCount ?? 0}</b>건
            </p>
          </div>
          {canAdminMutate(jwt?.role) && (
            <TotalBtn
              className='black'
              btnText='+ 게시글 등록'
              onClick={handleBoardRegister}
            />
          )}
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
            {getBoard?.list?.length > 0 ? (
              getBoard.list?.map((item: GetBoardFormList, index: number) => (
                <tr
                  className='pointer'
                  key={item.id}
                  onClick={() => handleDetail(item)}
                >
                  <td>{index + 1 + (searchParams?.page - 1) * 10}</td>
                  <td className='t-left'>{item.title ? item.title : '-'}</td>
                  <td>
                    <div
                      className={`table_file ${item.isFile ? 'active' : ''}`}
                    />
                    {/** <div className='table_file' /> */}
                  </td>
                  <td>통합관리자</td>
                  <td>
                    {item.createdAt
                      ? dayjs(item.createdAt).format('YYYY.MM.DD')
                      : ''}
                  </td>
                  <td>{item.viewCount ?? 0}</td>
                </tr>
              ))
            ) : (
              <EmptyTr colSpan={6} />
            )}
          </tbody>
        </table>

        <PaginationMain
          totalCount={getBoard?.totalCount ?? 0}
          limit={Number(searchParams?.size)}
        />
      </section>
    </>
  );
};

export default List;
