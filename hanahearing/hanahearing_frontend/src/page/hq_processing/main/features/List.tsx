import dayjs from 'dayjs';
import EmptyTr from '../../../../common/component/EmptyTr';
import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import SortableTh from '../../../../common/component/table/SortableTh';
import { useBase64 } from '../../../../common/hooks/useBase64';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { cycleListSortDir } from '../../../../common/utils/listSort';
import { Dispatch, SetStateAction } from 'react';
import { usePostHqProcessHistory } from '../hooks/usePostHqProcessHistory';
import {
  GetHqProcessHistoryApiForm,
  GetHqProcessHistoryForm,
  GetHqProcessHistoryFormItem,
} from '../interface';

interface ValuesForm {
  franchiseId: number;
  centerName: string;
}

const List = ({
  data,
  searchParams,
  setSearchParams,
}: {
  data: GetHqProcessHistoryForm;
  searchParams: GetHqProcessHistoryApiForm;
  setSearchParams: Dispatch<SetStateAction<GetHqProcessHistoryApiForm>>;
}) => {
  const { encode } = useBase64();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { mutate: PostHqProcessHistory } = usePostHqProcessHistory();

  const handleColumnSort = (sortKey: string) => {
    const next = cycleListSortDir(
      searchParams.sortBy,
      searchParams.sortDir,
      sortKey,
    );
    setSearchParams((prev) => ({
      ...prev,
      sortBy: next.sortBy,
      sortDir: next.sortDir,
      pageNo: '1',
    }));
  };

  const handleGoToDetail = (item: GetHqProcessHistoryFormItem) => {
    if (!item.typePk) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '처리 내역의 id 값이 존재하지 않습니다.',
        type: 'error',
      });
      return;
    }

    if (item.type === '1') {
      // 주문처리
      window.open(
        `order/detail/search/${encode(Number(item.franchiseId))}/${encode(Number(item.typePk))}`,
        '_blank',
      );
    } else if (item.type === '2')
      // 반품승인
      window.open(`returns/management/${item.typePk}`, '_blank');
    else if (item.type === '3')
      // 계정승인
      window.open(`account/hq`, '_blank');
    else if (item.type === '4')
      // 1:1문의 답변
      window.open(`board/qna/detail/${item.typePk}`, '_blank');
    else if (item.type === '5') {
      // 청구서 입력
      sessionStorage.removeItem('hqInvoiceEtc');
      window.open(
        `hq_invoice?franchiseId=${item.franchiseId}&etc=${item.typePk}`,
        '_blank',
      );
    }
    // 1.주문처리, 2.반품승인, 3.계정승인, 4.1:1문의 답변, 5. 청구서 입력
  };

  return (
    <>
      <div className="card mycard">
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between">
            <h3 className="card_heading mb-20px">본부처리내역 목록</h3>
          </div>
          <div className="table_stats">
            검색 결과 <span>{data?.totalCount}</span>건
          </div>

          <div className="table_scroll mb-25px">
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '80px' }} />
                <col style={{ width: '380px' }} />
                <col style={{ width: '300px' }} />
                <col style={{ width: '250px' }} />
                <col style={{ width: '350px' }} />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <SortableTh
                    label="센터명"
                    sortKey="centerName"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="구분"
                    sortKey="type"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="담당자"
                    sortKey="chargeName"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="처리일시"
                    sortKey="createdAt"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <th>처리상세</th>
                </tr>
              </thead>
              <tbody>
                {data?.list?.length > 0 ? (
                  data?.list?.map((item, index) => (
                    <tr>
                      <td className="text-center">
                        {10 * (Number(searchParams?.pageNo) - 1) + index + 1}
                      </td>
                      <td>{item.centerName}</td>
                      <td className="text-center">{item.typeName}</td>
                      <td className="text-center">{item.chargeName}</td>
                      <td className="text-center">
                        {item.createdAt
                          ? dayjs(item.createdAt).format('YYYY.MM.DD HH:mm:ss')
                          : '-'}
                      </td>
                      <td className="text-center">
                        {item.type !== '3' && (
                          <button
                            className="btn btn_xs w-116px btn-light px-0 m-auto"
                            onClick={() => handleGoToDetail(item)}
                          >
                            상세페이지로
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <EmptyTr />
                )}
              </tbody>
            </table>
          </div>

          <div className="row mt-25px">
            <div className="col-4"></div>
            <div className="col-4">
              <PaginationMain totalCount={data?.totalCount ?? 0} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default List;
