import {
  BillListSearchParamType,
  BillSpecListElementType,
  BillSpecListMapType,
  defaultBillSpecListElement,
} from '../../../interface/search';
import { useModal } from '../../../../../common/hooks/useModal';
import { useSearchParams } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import EmptyTr from '../../../../../common/component/EmptyTr';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import BillSpecDetailInner from '../modal/BillSpecDetailInner';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';
import { Dispatch, SetStateAction } from 'react';

interface Props {
  billSpecListMap: BillSpecListMapType;
  searchParam: BillListSearchParamType;
  setSearchParam: Dispatch<SetStateAction<BillListSearchParamType>>;
}

export default function List({
  billSpecListMap,
  searchParam,
  setSearchParam,
}: Props) {
  const { handleModal, resetModal } = useModal();

  const handleColumnSort = (sortKey: string) => {
    const next = cycleListSortDir(
      searchParam.sortBy,
      searchParam.sortDir,
      sortKey,
    );
    setSearchParam((prev) => ({
      ...prev,
      sortBy: next.sortBy,
      sortDir: next.sortDir,
      pageNo: 1,
    }));
  };

  const [urlSearchParams] = useSearchParams();
  const list = billSpecListMap.list;
  const totalCount = billSpecListMap.totalCount;
  const pageNo = Number(urlSearchParams.get('pageNo')) ?? 1;

  // 상세보기 중인 청구서 id
  const [currentDetail, setCurrentDetail] = useState<BillSpecListElementType>(
    defaultBillSpecListElement,
  );

  // 상세보기 버튼 callback
  const btnShowDetail = (data: BillSpecListElementType) => {
    setCurrentDetail(data);
  };

  // 상세보기 모달 닫기 callback
  const closeModal = () => {
    setCurrentDetail(defaultBillSpecListElement);
    resetModal(1);
  };

  // 모달 표시
  useEffect(() => {
    if (currentDetail.tradeStatementId !== 0) {
      handleModal({
        isOpen: true,
        type: '',
        className: 'my_modal modal_bill_spec',
        modalSize: 'xl',
        title: currentDetail.title,
        contents: (
          <BillSpecDetailInner data={currentDetail} closeModal={closeModal} />
        ),
        closeAction: closeModal,
      });
    }
  }, [currentDetail]);

  return (
    <div className="card mycard">
      <div className="card-body">
        <div className="table_stats">
          검색 결과 <span>{totalCount}</span>건
        </div>

        {/* <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '60px' }} />
              <col />
              <col style={{ width: '250px' }} />
              <col style={{ width: '150px' }} />
              <col style={{ width: '150px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>제목</th>
                <th>일자</th>
                <th>발행여부</th>
                <th>상세보기</th>
              </tr>
            </thead>
            <tbody>
              {list?.length === 0 ? (
                <EmptyTr />
              ) : (
                list?.map((item, idx) => (
                  <tr>
                    // NOTE: reverse list index
                    <td className="text-center">
                      {totalCount - 10 * (pageNo - 1) - idx}
                    </td>
                    <td className="text-center">{item.title}</td>
                    <td className="text-center">{item.issueDate}</td>
                    <td className="text-center">
                      {item.issuedFlag === 'Y' ? (
                        <span className="pill_status color-1">완료</span>
                      ) : (
                        <span className="pill_status color-4">대기</span>
                      )}
                    </td>
                    <td className="text-center">
                      <button
                        className="btn btn-light w-68px btn_xs px-0 m-auto"
                        onClick={() => btnShowDetail(item)}
                      >
                        상세보기
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div> */}

        {/* 260102 모바일 테이블 레이아웃으로 변경 - 상단의 기존 테이블 혹시 몰라 일단 주석 처리 */}

        <div className="table_scroll mb-10px">
          <table className="table table-bordered my_table">
            <thead>
              <tr>
                <SortableTh
                  label="일자"
                  sortKey="issueDate"
                  activeSortBy={searchParam.sortBy}
                  activeSortDir={searchParam.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="제목"
                  sortKey="title"
                  activeSortBy={searchParam.sortBy}
                  activeSortDir={searchParam.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="발행여부"
                  sortKey="issuedFlag"
                  activeSortBy={searchParam.sortBy}
                  activeSortDir={searchParam.sortDir}
                  onSort={handleColumnSort}
                />
              </tr>
            </thead>
          </table>
        </div>

        <table className="table table-bordered my_table mw-unset my_mobile_table mb-25px">
          <colgroup>
            <col style={{ width: '33.3%' }} />
            <col />
          </colgroup>
          <tbody className="border-5n">
            {list?.length === 0 ? (
              <EmptyTr />
            ) : (
              list?.map((item, idx) => (
                <>
                  <tr>
                    <th>No.</th>
                    {/* NOTE: reverse list index */}
                    <td className="p-5px">
                      {totalCount - 10 * (pageNo - 1) - idx}
                    </td>
                  </tr>
                  <tr>
                    <th>제목</th>
                    <td className="p-5px">{item.title}</td>
                  </tr>
                  <tr>
                    <th>일자</th>
                    <td className="p-5px">{item.issueDate}</td>
                  </tr>
                  <tr>
                    <th>발행여부</th>
                    <td className="p-5px">
                      {item.issuedFlag === 'Y' ? (
                        <span className="pill_status color-1 h-30px">완료</span>
                      ) : (
                        <span className="pill_status color-4 h-30px">대기</span>
                      )}
                    </td>
                  </tr>
                  <tr className="under-line">
                    <th>상세보기</th>
                    <td className="p-5px">
                      <button
                        className="btn btn-light w-68px btn_xs px-0"
                        onClick={() => btnShowDetail(item)}
                      >
                        상세보기
                      </button>
                    </td>
                  </tr>
                </>
              ))
            )}
          </tbody>
        </table>

        <PaginationMain totalCount={totalCount} />
      </div>
    </div>
  );
}
