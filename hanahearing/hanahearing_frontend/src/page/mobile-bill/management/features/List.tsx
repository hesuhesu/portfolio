import {
  buildStyles,
  CircularProgressbarWithChildren,
} from 'react-circular-progressbar';
import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import EmptyTr from '../../../../common/component/EmptyTr';
import { usePostFittingOrderManagementSearch } from '../../hooks/usePostFittingOrderManagementSearch';
import dayjs from 'dayjs';
import { useModal } from '../../../../common/hooks/useModal';
import { useDeleteFittingOrderManagementDocument } from '../../hooks/useDeleteFittingOrderManagementDocument';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { Dispatch, SetStateAction, useState } from 'react';
import InsuranceDocumentModal from './InsuranceDocumentModal';
import { watch } from 'fs';
import SortableTh from '../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../common/utils/listSort';
import { FittingOrderManagementSearchFilterForm } from '../../interface/management';

interface ListProps {
  data: any;
  setListMode: (mode: number) => void;
  // 컬럼 정렬 props — BillInsurance에서 전달
  searchParams: FittingOrderManagementSearchFilterForm;
  setSearchParams: Dispatch<
    SetStateAction<FittingOrderManagementSearchFilterForm>
  >;
}

const List = ({
  data,
  setListMode,
  searchParams,
  setSearchParams,
}: ListProps) => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const [insuranceDocumentId, setInsuranceDocumentId] = useState<number | null>(
    null,
  );
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const { mutate: deleteFittingOrderManagementDocument } =
    useDeleteFittingOrderManagementDocument();

  // 컬럼 헤더 클릭 시 정렬 — cycleListSortDir로 asc→desc→none 순환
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
      page: 1,
    }));
  };

  // 체크박스 클릭 시
  const handleCheckboxChange = (id: number, checked: boolean) => {
    if (checked) {
      setSelectedIds((prev) => [...prev, id]);
    } else {
      setSelectedIds((prev) => prev.filter((item) => item !== id));
    }
  };

  // 전체 선택 체크박스 (optional)
  const handleAllCheck = (checked: boolean) => {
    if (checked) {
      setSelectedIds(
        data?.list?.map((item: any) => item.insuranceDocumentId) ?? [],
      );
    } else {
      setSelectedIds([]);
    }
  };

  const InsuranceDocumentsModalClick = () => {
    handleModal({
      isOpen: true,
      type: '',
      contents: <InsuranceDocumentModal />,
      title: '기본정보 등록',
      modalSize: 'xl',
      depth: 1,
    });
  };

  const handleDelete = () => {
    if (selectedIds.length === 0) {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '삭제할 항목을 선택해주세요.',
        type: 'warning',
      });
      return;
    }

    handleModal({
      isOpen: true,
      title: '삭제',
      contents: '선택한 항목을 삭제하겠습니까?',
      type: 'warning',
      callback: () => {
        deleteFittingOrderManagementDocument(selectedIds);
        setSelectedIds([]);
      },
    });
  };

  return (
    <div className="card mycard">
      <div className="card-body">
        <div className="d-flex align-items-start justify-content-between">
          <h3 className="card_heading mb-20px">건강보험 급여관리 목록</h3>
        </div>
        <div className="table_stats">
          검색 결과 <span>{data?.totalCount}</span>건
        </div>
        <div className="table_scroll mb-25px" style={{ maxWidth: '1583px' }}>
          <table
            className="table table-bordered my_table"
            style={{ width: '3160px' }}
          >
            <colgroup>
              <col style={{ width: '80px' }} />
              <col style={{ width: '80px' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '110px' }} />

              <col style={{ width: '70px' }} />
              <col style={{ width: '70px' }} />
              <col style={{ width: '110px' }} />
              <col style={{ width: '100px' }} />

              <col style={{ width: '110px' }} />
              <col style={{ width: '70px' }} />
              <col style={{ width: '70px' }} />
              <col style={{ width: '189px' }} />

              <col style={{ width: '140px' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '140px' }} />

              <col style={{ width: '140px' }} />
              <col style={{ width: '130px' }} />
              <col style={{ width: '130px' }} />
              <col style={{ width: '118px' }} />

              <col style={{ width: '118px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />

              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />
            </colgroup>
            <thead>
              <tr>
                <th rowSpan={2}>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={
                      (data?.list?.length ?? 0) > 0 &&
                      selectedIds.length === (data?.list?.length ?? 0)
                    }
                    onChange={(e) => handleAllCheck(e.target.checked)}
                  />
                </th>
                <th rowSpan={2}>No.</th>
                <SortableTh
                  label="진행률"
                  sortKey="progress"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  rowSpan={2}
                  className="text-center"
                />
                <SortableTh
                  label="센터명"
                  sortKey="centerName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  rowSpan={2}
                />
                <th colSpan={2}>내구연한</th>
                <SortableTh
                  label="구매날짜"
                  sortKey="saleDate"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  rowSpan={2}
                  className="text-center"
                />
                <SortableTh
                  label="이름"
                  sortKey="customerName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  rowSpan={2}
                />
                <SortableTh
                  label="생년월일"
                  sortKey="customerBirth"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  rowSpan={2}
                  className="text-center"
                />
                <SortableTh
                  label={
                    <>
                      수급자
                      <br />
                      여부
                    </>
                  }
                  sortKey="isBeneficiary"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  rowSpan={2}
                  className="text-center"
                />
                <SortableTh
                  label={
                    <>
                      위임/
                      <br />
                      본인
                    </>
                  }
                  sortKey="delegate"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  rowSpan={2}
                  className="text-center"
                />
                <SortableTh
                  label="제품"
                  sortKey="productName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  rowSpan={2}
                />
                <SortableTh
                  label="금액(원)"
                  sortKey="price"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  rowSpan={2}
                  className="text-end"
                />
                <SortableTh
                  label="본인부담금(원)"
                  sortKey="myCharge"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  rowSpan={2}
                  className="text-end"
                />
                <SortableTh
                  label="위임액(원)"
                  sortKey="delegateAmount"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  rowSpan={2}
                  className="text-end"
                />
                <SortableTh
                  label="처방전"
                  sortKey="prescription"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  rowSpan={2}
                  className="text-center"
                />
                <SortableTh
                  label="검수확인서"
                  sortKey="inspection"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  rowSpan={2}
                  className="text-center"
                />
                <SortableTh
                  label="청구일"
                  sortKey="chargeDt"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  rowSpan={2}
                  className="text-center"
                />
                <SortableTh
                  label="신분증 보유"
                  sortKey="hasIdCard"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  rowSpan={2}
                  className="text-center"
                />
                <SortableTh
                  label="작성완료"
                  sortKey="finished"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  rowSpan={2}
                  className="text-center"
                />
                <SortableTh
                  label={
                    <>
                      위임액
                      <br />
                      입금확인
                    </>
                  }
                  sortKey="delegateChecked"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  rowSpan={2}
                  className="text-center"
                />
                <th colSpan={2}>1차 후기</th>
                <th colSpan={2}>2차 후기</th>
                <th colSpan={2}>3차 후기</th>
                <th colSpan={2}>4차 후기</th>
              </tr>
              <tr>
                {/* 내구연한 서브컬럼 — 동일 sale_date 정렬 */}
                <SortableTh
                  label="월"
                  sortKey="dDayM"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="일"
                  sortKey="dDayD"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                {/* 1~4차 후기 제출/입금 서브컬럼 */}
                <SortableTh
                  label="제출"
                  sortKey="submitDt1"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="입금"
                  sortKey="submitChecked1"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="제출"
                  sortKey="submitDt2"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="입금"
                  sortKey="submitChecked2"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="제출"
                  sortKey="submitDt3"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="입금"
                  sortKey="submitChecked3"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="제출"
                  sortKey="submitDt4"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="입금"
                  sortKey="submitChecked4"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
              </tr>
            </thead>
            <tbody>
              {(data?.list?.length ?? 0) > 0 ? (
                data?.list.map((item: any, index: number) => (
                  <tr>
                    <td className="text-center">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id=""
                        checked={selectedIds.includes(item.insuranceDocumentId)}
                        onChange={(e) =>
                          handleCheckboxChange(
                            item.insuranceDocumentId,
                            e.target.checked,
                          )
                        }
                      />
                    </td>
                    <td className="text-center">{index + 1}</td>
                    <td>
                      {(() => {
                        const progress = item.progress ?? 0;
                        const progressPercent = (progress / 4) * 100;

                        return (
                          <div className="circle_progress_outer">
                            <CircularProgressbarWithChildren
                              value={progressPercent}
                              text={progressPercent.toString() + '%'}
                              styles={buildStyles({
                                textSize: '30px',
                                pathColor: '#005F88',
                                textColor: '#222',
                                trailColor: '#D6D6D6',
                                backgroundColor: '#f00',
                              })}
                            />
                          </div>
                        );
                      })()}
                    </td>
                    <td className="text-center">{item.centerName}</td>
                    <td className="text-center">{item.ddayM ?? '-'}</td>
                    <td className="text-center">{item.ddayD ?? '-'}</td>
                    <td className="text-center">
                      {dayjs(item.saleDate).format('YYYY.MM.DD')}
                    </td>
                    <td className="text-center">
                      {item.customerAlias || item.customerName}
                    </td>
                    <td className="text-center">
                      {dayjs(item.customerBirth).format('YYYY.MM.DD')}
                    </td>
                    <td className="text-center">
                      {item.isBeneficiary != null
                        ? item.isBeneficiary
                          ? '예'
                          : '아니오'
                        : '-'}
                    </td>

                    <td className="text-center">
                      {item.delegate === 'D'
                        ? '위임'
                        : item.delegate === 'M'
                          ? '본인'
                          : '-'}
                    </td>
                    <td>{item.productName ?? '-'}</td>
                    <td className="text-end">{item.price ?? '-'}</td>
                    <td className="text-end">{item.myCharge ?? '-'}</td>
                    <td className="text-end">{item.delegateAmount ?? '-'}</td>

                    <td className="text-center">
                      {item.prescription === 'C'
                        ? '센터'
                        : item.prescription == 'M'
                          ? '본인'
                          : '-'}
                    </td>
                    <td className="text-center">
                      {item.inspection === 'C'
                        ? '센터'
                        : item.inspection == 'M'
                          ? '본인'
                          : '-'}
                    </td>
                    <td className="text-center">
                      {item.chargeDt
                        ? dayjs(item.chargeDt).format('YYYY.MM.DD')
                        : '-'}
                    </td>
                    <td className="text-center">{item.hasIdCard ?? '-'}</td>
                    <td className="text-center">
                      {item.finished === 'Y' ? '완료' : '미완료'}
                    </td>
                    <td className="text-center">{item.delegateChecked}</td>

                    <td className="text-center">{item.submitDt1 ?? '-'}</td>
                    <td className="text-center">
                      {item.submitChecked1 === 'Y' ? '완료' : '미완료'}
                    </td>
                    <td className="text-center">{item.submitDt2 ?? '-'}</td>
                    <td className="text-center">
                      {item.submitChecked2 === 'Y' ? '완료' : '미완료'}
                    </td>
                    <td className="text-center">{item.submitDt3 ?? '-'}</td>
                    <td className="text-center">
                      {item.submitChecked3 === 'Y' ? '완료' : '미완료'}
                    </td>
                    <td className="text-center">{item.submitDt4 ?? '-'}</td>
                    <td className="text-center">
                      {item.submitChecked4 === 'Y' ? '완료' : '미완료'}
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
          <div className="col-2"></div>
          <div className="col-8">
            <PaginationMain totalCount={data?.totalCount ?? 0} />
          </div>
          <div className="col-2 d-flex align-items-center justify-content-end">
            <button
              className="btn btn-primary color-2 w-90px btn_md ms-5px"
              onClick={InsuranceDocumentsModalClick}
            >
              등록
            </button>
            {data?.totalCount > 0 && (
              <button
                className="btn btn-light color-2 w-90px btn_md ms-5px"
                onClick={() => {
                  setListMode(2);
                }}
              >
                수정
              </button>
            )}
            <button
              className="btn btn-danger w-90px btn_md ms-5px"
              onClick={handleDelete}
            >
              삭제
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default List;
