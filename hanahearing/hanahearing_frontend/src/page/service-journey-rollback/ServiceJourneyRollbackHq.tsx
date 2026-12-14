import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { FormProvider, useForm } from 'react-hook-form';
import {
  getHqServiceJourneyRollbackListApi,
  postHqServiceJourneyRollbackReviewApi,
} from '../../api/customer/serviceJourney';
import EmptyTr from '../../common/component/EmptyTr';
import FranchiseSelectForFilter from '../../common/component/franchiseSelect/FranchiseSelectForFilter';
import PaginationSub from '../../common/component/pagination/PaginationSub';
import { useModal } from '../../common/hooks/useModal';
import { useGetFranchise } from '../franchise/main/hooks/useGetFranchise';
import { useState } from 'react';
import SortableTh from '../../common/component/table/SortableTh';
import { cycleListSortDir, ListSortDir } from '../../common/utils/listSort';

function formatRequestedAt(value?: string | null): string {
  if (!value) {
    return '-';
  }
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed.format('YYYY-MM-DD HH:mm:ss') : value;
}

type RollbackRow = {
  rollbackRequestId: number;
  franchiseId?: number | null;
  franchiseName?: string | null;
  customerId: number;
  customerName?: string | null;
  customerAlias?: string | null;
  stepNo: number;
  currentStepNo?: number | null;
  status: string;
  requestReason?: string | null;
  requestedByName?: string | null;
  requestedAt?: string | null;
};

/** 고객명·별칭·번호를 한 줄로 (테이블 줄바꿈 방지) */
function formatCustomerLabel(row: RollbackRow): string {
  const name = row.customerName?.trim() || '';
  const alias = row.customerAlias?.trim() || '';
  const idPart = `(${row.customerId})`;
  if (name && alias && name !== alias) {
    return `${name} (${alias}) ${idPart}`;
  }
  const label = alias || name || '-';
  return `${label} ${idPart}`;
}

/** 처리 상태 라벨 — 주문목록 등 pill_status 패턴 */
function RollbackStatusLabel({ status }: { status: string }) {
  if (status === 'APPROVED') {
    return <span className="pill_status color-1 h-30px m-auto">승인</span>;
  }
  if (status === 'REJECTED') {
    return <span className="pill_status color-3 h-30px m-auto">거절</span>;
  }
  if (status === 'PENDING') {
    return <span className="pill_status color-2 h-30px m-auto">대기</span>;
  }
  return <span className="pill_status color-2 h-30px m-auto">{status}</span>;
}

type FilterForm = {
  customerKeyword: string;
  franchiseId: string;
  /** 빈 문자열 = 전체 */
  status: string;
};

const PAGE_SIZE = 20;

/** 본부 — 여정 스텝 롤백 요청 (hq_processing 레이아웃 패턴) */
export default function ServiceJourneyRollbackHq() {
  const queryClient = useQueryClient();
  const { handleModal } = useModal();
  const { data: getFranchise } = useGetFranchise();

  const form = useForm<FilterForm>({
    // 기본: 대기 — 승인/거절 처리 대상부터 보이게
    defaultValues: {
      customerKeyword: '',
      franchiseId: '-1',
      status: 'PENDING',
    },
  });
  const customerKeyword = form.watch('customerKeyword');
  const franchiseIdRaw = form.watch('franchiseId');
  const statusFilter = form.watch('status');
  const franchiseId =
    franchiseIdRaw && franchiseIdRaw !== '-1' ? Number(franchiseIdRaw) : null;

  // 서버 정렬·페이지네이션 (전체 데이터 ORDER BY 후 LIMIT)
  const [pageNo, setPageNo] = useState(1);
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<ListSortDir | null>(null);

  const listQuery = useQuery({
    queryKey: [
      'hqServiceJourneyRollback',
      customerKeyword,
      franchiseId,
      statusFilter,
      pageNo,
      sortBy,
      sortDir,
    ],
    queryFn: async () => {
      const res = await getHqServiceJourneyRollbackListApi({
        franchiseId,
        customerKeyword: customerKeyword?.trim() || undefined,
        status: statusFilter?.trim() || undefined,
        // BE는 0-based pageNo
        pageNo: Math.max(0, pageNo - 1),
        limit: PAGE_SIZE,
        sortBy,
        sortDir,
      });
      if (res?.data?.code !== '0000') {
        throw new Error(res?.data?.message || '목록 조회 실패');
      }
      return res.data.result as {
        content: RollbackRow[];
        totalElements: number;
      };
    },
  });

  const reviewMutation = useMutation({
    mutationFn: async (args: {
      rollbackRequestId: number;
      status: 'APPROVED' | 'REJECTED';
    }) => {
      const res = await postHqServiceJourneyRollbackReviewApi(
        args.rollbackRequestId,
        { status: args.status },
      );
      if (res?.data?.code !== '0000') {
        throw new Error(res?.data?.message || '처리 실패');
      }
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['hqServiceJourneyRollback'] });
      handleModal({
        isOpen: true,
        type: 'alert',
        title: '알림',
        contents: '처리되었습니다.',
      });
    },
    onError: (err: Error) => {
      handleModal({
        isOpen: true,
        type: 'error',
        title: '오류',
        contents: err?.message || '처리에 실패했습니다.',
      });
    },
  });

  const rows = listQuery.data?.content ?? [];
  const totalCount = listQuery.data?.totalElements ?? 0;

  const handleColumnSort = (sortKey: string) => {
    const next = cycleListSortDir(sortBy, sortDir, sortKey);
    setSortBy(next.sortBy);
    setSortDir(next.sortDir);
    setPageNo(1);
  };

  const onSearch = form.handleSubmit(() => {
    setPageNo(1);
    void listQuery.refetch();
  });

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">여정 롤백</h3>

      <form onSubmit={onSearch}>
        <div className="filter_wrap">
          <div className="row">
            <div className="col-md-3 col-12 my_filter_2_5">
              <FranchiseSelectForFilter
                value={franchiseIdRaw ?? '-1'}
                onChange={(v) => {
                  form.setValue('franchiseId', v === null ? '-1' : String(v));
                }}
                franchiseList={getFranchise ?? []}
                label="센터명"
                className="form-select w-200px"
                showAllOption={true}
              />
            </div>
            <div className="col-md-3 col-12">
              <div className="frm_row">
                <label
                  htmlFor="sj-rollback-customer-keyword"
                  className="form-label frm_label"
                >
                  고객명/별칭
                </label>
                <input
                  id="sj-rollback-customer-keyword"
                  type="text"
                  className="form-control w-200px"
                  placeholder="고객명 또는 별칭"
                  {...form.register('customerKeyword')}
                />
              </div>
            </div>
            <div className="col-md-2 col-12">
              <div className="frm_row">
                <label
                  htmlFor="sj-rollback-status"
                  className="form-label frm_label"
                >
                  상태
                </label>
                <select
                  id="sj-rollback-status"
                  className="form-select w-135px"
                  {...form.register('status')}
                >
                  <option value="">전체</option>
                  <option value="PENDING">대기</option>
                  <option value="APPROVED">승인</option>
                  <option value="REJECTED">거절</option>
                </select>
              </div>
            </div>
            <div className="col-md-2 col-12 d-flex align-items-end">
              <button
                type="submit"
                className="btn btn-success color-2 w-80px btn_sm"
              >
                검색
              </button>
            </div>
          </div>
        </div>
      </form>

      <div className="card mycard">
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between">
            <h3 className="card_heading mb-20px">여정 롤백 요청 목록</h3>
          </div>
          <div className="table_stats">
            검색 결과 <span>{totalCount}</span>건
          </div>

          <div className="table_scroll mb-25px">
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '70px' }} />
                <col style={{ width: '140px' }} />
                <col style={{ width: '220px' }} />
                <col style={{ width: '90px' }} />
                <col style={{ width: '90px' }} />
                <col style={{ width: '100px' }} />
                <col />
                <col style={{ width: '200px' }} />
                <col style={{ width: '160px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th className="text-center">No.</th>
                  <SortableTh
                    label="센터명"
                    sortKey="franchiseName"
                    activeSortBy={sortBy}
                    activeSortDir={sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="고객"
                    sortKey="customer"
                    activeSortBy={sortBy}
                    activeSortDir={sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="요청 step"
                    sortKey="stepNo"
                    activeSortBy={sortBy}
                    activeSortDir={sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="현재 step"
                    sortKey="currentStepNo"
                    activeSortBy={sortBy}
                    activeSortDir={sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="요청자"
                    sortKey="requestedByName"
                    activeSortBy={sortBy}
                    activeSortDir={sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="사유"
                    sortKey="requestReason"
                    activeSortBy={sortBy}
                    activeSortDir={sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="요청일시"
                    sortKey="requestedAt"
                    activeSortBy={sortBy}
                    activeSortDir={sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <th>처리</th>
                </tr>
              </thead>
              <tbody>
                {listQuery.isLoading ? (
                  <EmptyTr colSpan={9} msg="조회 중…" />
                ) : rows.length === 0 ? (
                  <EmptyTr colSpan={9} />
                ) : (
                  rows.map((row, idx) => (
                    <tr key={row.rollbackRequestId}>
                      <td className="text-center">
                        {totalCount - (pageNo - 1) * PAGE_SIZE - idx}
                      </td>
                      <td className="text-center">
                        {row.franchiseName ?? '-'}
                      </td>
                      <td className="text-nowrap">
                        {formatCustomerLabel(row)}
                      </td>
                      <td className="text-center">{row.stepNo}</td>
                      <td className="text-center">
                        {row.currentStepNo ?? '-'}
                      </td>
                      <td className="text-center">
                        {row.requestedByName ?? '-'}
                      </td>
                      <td>{row.requestReason ?? '-'}</td>
                      <td className="text-center text-nowrap">
                        {formatRequestedAt(row.requestedAt)}
                      </td>
                      <td className="text-center">
                        {row.status === 'PENDING' ? (
                          <div className="d-flex gap-5px justify-content-center flex-wrap">
                            <button
                              type="button"
                              className="btn btn-success btn_xs h-34px"
                              disabled={reviewMutation.isPending}
                              onClick={() =>
                                handleModal({
                                  isOpen: true,
                                  type: 'warning',
                                  title: '롤백 승인',
                                  contents: `${row.stepNo}단계만 재편집을 허용합니다. 이후 단계(${
                                    row.currentStepNo ?? '-'
                                  }까지)는 유지됩니다.`,
                                  callback: () =>
                                    reviewMutation.mutateAsync({
                                      rollbackRequestId: row.rollbackRequestId,
                                      status: 'APPROVED',
                                    }),
                                })
                              }
                            >
                              승인
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline-danger btn_xs h-34px"
                              disabled={reviewMutation.isPending}
                              onClick={() =>
                                handleModal({
                                  isOpen: true,
                                  type: 'warning',
                                  title: '롤백 거절',
                                  contents: '이 요청을 거절할까요?',
                                  callback: () =>
                                    reviewMutation.mutateAsync({
                                      rollbackRequestId: row.rollbackRequestId,
                                      status: 'REJECTED',
                                    }),
                                })
                              }
                            >
                              거절
                            </button>
                          </div>
                        ) : (
                          <RollbackStatusLabel status={row.status} />
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <PaginationSub
            totalCount={totalCount}
            currentPage={pageNo}
            limit={PAGE_SIZE}
            onChangeCallback={(nextPage) => setPageNo(nextPage)}
          />
        </div>
      </div>
    </FormProvider>
  );
}
