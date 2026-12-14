import dayjs from 'dayjs';
import { useMemo, useState } from 'react';
import { formattedYMDHMS } from '../../../../common/utils/formatDay';
import { formatNumberWithCommas } from '../../../../common/utils/formatNumberWithComas';
import { useAuthority } from '../../../../common/hooks/useAuthority';
import { GetPointCashExchangeListForm } from '../../interface/main';
import { useGetFranchisePointCashExchange } from '../hooks/useGetFranchisePointCashExchange';
import useGetFranchisePointCashExchangeExcelDownload from '../hooks/useGetFranchisePointCashExchangeExcelDownload';
import SortableTh from '../../../../common/component/table/SortableTh';
import {
  clientSortRows,
  cycleListSortDir,
  ListSortDir,
} from '../../../../common/utils/listSort';

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'REQUESTED':
      return '신청';
    default:
      return status || '-';
  }
};

const buildYearOptions = (currentYear: number) => {
  const startYear = currentYear - 5;
  return Array.from({ length: 6 }, (_, index) => startYear + index);
};

/** 가맹점 관리 — 포인트 환전 신청 목록 (좌측 가맹점 + 년/월 필터) */
const Tab4 = ({ selectFranchise }: { selectFranchise: number | null }) => {
  const now = dayjs();
  const [year, setYear] = useState<number>(now.year());
  const [month, setMonth] = useState<number>(now.month() + 1);
  const canExcel = useAuthority('EXCEL');
  const { mutate: downloadExcel, isPending: isExcelDownloading } =
    useGetFranchisePointCashExchangeExcelDownload();

  const searchParams = useMemo(
    () =>
      selectFranchise !== null
        ? {
            franchiseId: selectFranchise,
            year,
            month,
          }
        : null,
    [selectFranchise, year, month],
  );

  const { data, isLoading } = useGetFranchisePointCashExchange(searchParams);
  const listRaw: GetPointCashExchangeListForm['list'] = data?.list ?? [];
  const yearOptions = buildYearOptions(now.year());

  // 전량 조회(년/월 단위) 목록 — 클라이언트 정렬만 사용
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<ListSortDir | null>(null);
  const handleColumnSort = (sortKey: string) => {
    const next = cycleListSortDir(sortBy, sortDir, sortKey);
    setSortBy(next.sortBy);
    setSortDir(next.sortDir);
  };
  const list = clientSortRows(listRaw, sortBy, sortDir, {
    getValue: (row, key) =>
      key === 'customerAlias'
        ? (row as (typeof listRaw)[number]).customerAlias ||
          (row as (typeof listRaw)[number]).customerName
        : (row as Record<string, unknown>)?.[key],
  });

  const handleExcelDownload = () => {
    if (!searchParams || list.length === 0) {
      return;
    }
    downloadExcel(searchParams);
  };

  return (
    <div className="card mycard">
      <div className="card-body">
        <div className="d-flex align-items-start justify-content-between mb-20px">
          <h3 className="card_heading mb-0">환전 신청 목록</h3>
          <div className="d-flex flex-column align-items-end">
            <div className="title_right_wrap d-flex align-items-center">
              <div className="frm_row mb-0">
                <label
                  htmlFor="pointCashExchangeYear"
                  className="form-label frm_label"
                >
                  년
                </label>
                <select
                  id="pointCashExchangeYear"
                  className="form-select w-120px"
                  value={year}
                  onChange={(e) => setYear(Number(e.target.value))}
                >
                  {yearOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}년
                    </option>
                  ))}
                </select>
                <label
                  htmlFor="pointCashExchangeMonth"
                  className="form-label frm_label ms-10px"
                >
                  월
                </label>
                <select
                  id="pointCashExchangeMonth"
                  className="form-select w-100px ms-5px"
                  value={month}
                  onChange={(e) => setMonth(Number(e.target.value))}
                >
                  {Array.from({ length: 12 }, (_, index) => index + 1).map(
                    (item) => (
                      <option key={item} value={item}>
                        {item}월
                      </option>
                    ),
                  )}
                </select>
              </div>
            </div>
            <p className="text-muted mb-0 mt-5px">500P 이상 환전가능합니다</p>
          </div>
        </div>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '160px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '180px' }} />
              <col style={{ width: '100px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <SortableTh
                  label="신청일시"
                  sortKey="requestedAt"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="가맹점"
                  sortKey="centerName"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="고객명"
                  sortKey="customerAlias"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="환전 포인트"
                  sortKey="exchangePoints"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="은행"
                  sortKey="bank"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="예금주"
                  sortKey="accountName"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="계좌번호"
                  sortKey="accountNumber"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="상태"
                  sortKey="status"
                  activeSortBy={sortBy}
                  activeSortDir={sortDir}
                  onSort={handleColumnSort}
                />
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={9} className="text-center py-40px text-muted">
                    조회 중입니다.
                  </td>
                </tr>
              ) : list.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-40px text-muted">
                    조회된 환전 신청 내역이 없습니다.
                  </td>
                </tr>
              ) : (
                list.map((item, index) => (
                  <tr key={item.pointCashExchangeId}>
                    <td className="text-center">{index + 1}</td>
                    <td className="text-center">
                      {item.requestedAt
                        ? formattedYMDHMS(item.requestedAt)
                        : '-'}
                    </td>
                    <td className="text-center">{item.centerName}</td>
                    <td className="text-center">
                      {item.customerAlias || item.customerName}
                    </td>
                    <td className="text-center">
                      {formatNumberWithCommas(item.exchangePoints)}
                    </td>
                    <td className="text-center">{item.bank}</td>
                    <td className="text-center">{item.accountName}</td>
                    <td className="text-center">{item.accountNumber}</td>
                    <td className="text-center">
                      <span className="pill_status color-1">
                        {getStatusLabel(item.status)}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {canExcel && (
          <div className="row mt-25px">
            <div className="col-4">
              <button
                type="button"
                className="btn btn-light color-3 w-120px btn_md ms-5px"
                onClick={handleExcelDownload}
                disabled={list.length === 0 || isExcelDownloading}
              >
                <img
                  src={
                    process.env.PUBLIC_URL + '/assets/icons/ico_download.svg'
                  }
                  alt=""
                  className="me-5px"
                />
                엑셀 다운로드
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tab4;
