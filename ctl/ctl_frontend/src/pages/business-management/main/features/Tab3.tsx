/**
 * @file 업체관리 — 특이사항(판단로그) 탭
 * @description 판단로그 목록·상세·등록·수정·삭제 API 연동
 * @apis GET/POST/PUT/DELETE /api/company/{companyId}/decision-logs
 * @apis GET /api/company/{companyId}/decision-logs/export
 * @see Tab2.tsx — 동일 list/detail/register/modify 패턴
 */
import { useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useEffect, useMemo, useState } from 'react';
import SearchFilterActions from '../../../../common/components/button/SearchFilterActions';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import DateRangePicker from '../../../../common/components/datepicker/DateRangePicker';
import DateSinglePicker from '../../../../common/components/datepicker/DateSinglePicker';
import EmptyTr from '../../../../common/components/empty/EmptyTr';
import PaginationSub from '../../../../common/components/pagination/PaginationSub';
import CustomSelectC from '../../../../common/components/selectbox/CustomSelectC';
import TableColumnFilterRow from '../../../../common/components/table/TableColumnFilterRow';
import { useMenuPermission } from '../../../../common/hooks/useMenuPermission';
import { useModal } from '../../../../common/hooks/useModal';
import { useTableColumnFilters } from '../../../../common/hooks/useTableColumnFilters';
import {
  formatDisplayCount,
  formatDisplayDate,
} from '../../../../common/utils/format';
import {
  fromSearchField,
  SearchFieldItem,
  toSearchField,
} from '../../../../common/utils/searchField';
import { getTableRowNumber } from '../../../../common/utils/tableRowNumber';
import { useDeleteCompanyCompanyIdDecisionLogsId } from '../../../../hooks/판단로그관리/useDeleteCompanyCompanyIdDecisionLogsId';
import { useGetCompanyCompanyIdDecisionLogs } from '../../../../hooks/판단로그관리/useGetCompanyCompanyIdDecisionLogs';
import { useGetCompanyCompanyIdDecisionLogsExport } from '../../../../hooks/판단로그관리/useGetCompanyCompanyIdDecisionLogsExport';
import { useGetCompanyCompanyIdDecisionLogsId } from '../../../../hooks/판단로그관리/useGetCompanyCompanyIdDecisionLogsId';
import { usePostCompanyCompanyIdDecisionLogs } from '../../../../hooks/판단로그관리/usePostCompanyCompanyIdDecisionLogs';
import { usePutCompanyCompanyIdDecisionLogs } from '../../../../hooks/판단로그관리/usePutCompanyCompanyIdDecisionLogs';
import {
  GetCompanyCompanyIdDecisionLogsFormContents,
  type GetCompanyCompanyIdDecisionLogsExportApiForm,
} from '../../../../interfaces/판단로그관리';
import { getListSortClass, getNextListSort } from '../hooks/listSort';

const LIST_PAGE_SIZE = 10;

/** 판단로그 목록 컬럼 필터 (No. 제외) */
const FILTER_COLUMNS = [
  { key: 'id', filterable: false },
  { key: 'logId' },
  { key: 'content' },
  { key: 'inv' },
  { key: 'author' },
  { key: 'createdAt' },
];
const FILTER_KEYS = FILTER_COLUMNS.map((column) => column.key);

const PERIOD_FILTER_OPTIONS = [
  { value: '1', label: '1개월' },
  { value: '', label: '전체' },
];

/** 기간 프리셋 — 최근 1개월 */
const buildOneMonthRange = () => ({
  startDate: dayjs().subtract(1, 'month').format('YYYY-MM-DD'),
  endDate: dayjs().format('YYYY-MM-DD'),
});

const formatCreatedAt = (createdAt?: string) => formatDisplayDate(createdAt);

/** export API — 목록 필터와 동일 조건(페이지 제외), 빈 값 제외 */
const buildCompanyDecisionLogExportParams = (
  companyId: number,
  startDate: string,
  endDate: string,
  searchKeyword: string,
  searchField: SearchFieldItem[],
  sortBy: string,
  sortDirection: string,
): GetCompanyCompanyIdDecisionLogsExportApiForm => {
  const params: GetCompanyCompanyIdDecisionLogsExportApiForm = {
    companyId: String(companyId),
  };

  if (startDate) params.startDate = startDate;
  if (endDate) params.endDate = endDate;
  if (searchKeyword) params.searchKeyword = searchKeyword;
  if (searchField.length > 0) params.searchField = searchField;
  if (sortBy) params.sortBy = sortBy;
  if (sortDirection) params.sortDirection = sortDirection;

  return params;
};

const Tab3 = ({ companyId }: { companyId: number }) => {
  const qc = useQueryClient();

  const { canEdit, canDelete } = useMenuPermission(9);
  const { handleModal, closeModal } = useModal();

  // 서버 페이징 목록 — searchField로 API 필터 (현재 페이지만 클라이언트 필터 금지)
  const [searchField, setSearchField] = useState<SearchFieldItem[]>([]);
  const syncedFilters = useMemo(
    () => fromSearchField(searchField),
    [searchField],
  );
  const {
    draftFilters,
    setDraftFilter,
    applyColumnFilter,
    resetFilters: resetColumnFilters,
  } = useTableColumnFilters(FILTER_KEYS, syncedFilters);

  const defaultRange = buildOneMonthRange();

  const [mode, setMode] = useState<'list' | 'modify' | 'register' | 'detail'>(
    'list',
  );
  const [queryId, setQueryId] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('');
  const [page, setPage] = useState(1);

  const [periodPreset, setPeriodPreset] = useState('1');
  const [draftStartDate, setDraftStartDate] = useState(defaultRange.startDate);
  const [draftEndDate, setDraftEndDate] = useState(defaultRange.endDate);
  const [appliedStartDate, setAppliedStartDate] = useState(
    defaultRange.startDate,
  );
  const [appliedEndDate, setAppliedEndDate] = useState(defaultRange.endDate);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [typingKeyword, setTypingKeyword] = useState('');

  const [logId, setLogId] = useState('');
  const [inv, setInv] = useState('');
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');

  const listParams = {
    companyId: String(companyId),
    startDate: appliedStartDate,
    endDate: appliedEndDate,
    searchKeyword,
    searchField,
    page: String(page),
    size: String(LIST_PAGE_SIZE),
    sortBy,
    sortDirection,
  };

  const { data: decisionLogList, isFetched: isDecisionLogListFetched } =
    useGetCompanyCompanyIdDecisionLogs(listParams);

  const { data: decisionLogDetail } = useGetCompanyCompanyIdDecisionLogsId(
    queryId
      ? {
          companyId: String(companyId),
          id: String(queryId),
        }
      : undefined,
  );

  const { mutate: postDecisionLog } = usePostCompanyCompanyIdDecisionLogs(1);
  const { mutate: putDecisionLog } = usePutCompanyCompanyIdDecisionLogs(1);
  const { mutate: deleteDecisionLog } =
    useDeleteCompanyCompanyIdDecisionLogsId(1);
  const { mutate: exportDecisionLogs, isPending: isExportPending } =
    useGetCompanyCompanyIdDecisionLogsExport(1);

  const invalidateDecisionLogQueries = () => {
    qc.invalidateQueries({ queryKey: ['getCompanyCompanyIdDecisionLogs'] });
    qc.invalidateQueries({ queryKey: ['getCompanyCompanyIdDecisionLogsId'] });
  };

  const resetForm = () => {
    setLogId('');
    setInv('');
    setAuthor('');
    setContent('');
  };

  const resetFilters = () => {
    const range = buildOneMonthRange();
    setPeriodPreset('1');
    setDraftStartDate(range.startDate);
    setDraftEndDate(range.endDate);
    setAppliedStartDate(range.startDate);
    setAppliedEndDate(range.endDate);
    setSearchKeyword('');
    setTypingKeyword('');
    setSearchField([]);
    resetColumnFilters();
    setSortBy('');
    setSortDirection('');
    setPage(1);
  };

  // 업체 변경 시 목록 화면·필터·폼 리셋
  useEffect(() => {
    setMode('list');
    setQueryId(null);
    resetFilters();
    resetForm();
  }, [companyId]);

  // 수정 모드 진입 시 상세 데이터로 폼 동기화
  useEffect(() => {
    if (mode !== 'modify' || !decisionLogDetail) return;
    setLogId(decisionLogDetail.logId ?? '');
    setInv(decisionLogDetail.inv ?? '');
    setAuthor(decisionLogDetail.author ?? '');
    setContent(decisionLogDetail.content ?? '');
  }, [mode, decisionLogDetail]);

  const handleSortColumn = (columnId: string) => {
    const next = getNextListSort(columnId, sortBy, sortDirection);
    setSortBy(next.sortBy);
    setSortDirection(next.sortDirection);
    setPage(1);
  };

  const applyDateRange = (startDate: string, endDate: string) => {
    setDraftStartDate(startDate);
    setDraftEndDate(endDate);
    setAppliedStartDate(startDate);
    setAppliedEndDate(endDate);
    setPage(1);
  };

  const handlePeriodSelect = (value: string) => {
    setPeriodPreset(value);
    if (value === '1') {
      const range = buildOneMonthRange();
      applyDateRange(range.startDate, range.endDate);
      return;
    }
    applyDateRange('', '');
  };

  const handleSearch = () => {
    setAppliedStartDate(draftStartDate);
    setAppliedEndDate(draftEndDate);
    setSearchKeyword(typingKeyword);
    setPage(1);
  };

  /** 검색 필터 초기화 — 기간 1개월 · 검색어 비움 */
  const handleFilterReset = () => {
    const range = buildOneMonthRange();
    setPeriodPreset('1');
    setDraftStartDate(range.startDate);
    setDraftEndDate(range.endDate);
    setAppliedStartDate(range.startDate);
    setAppliedEndDate(range.endDate);
    setTypingKeyword('');
    setSearchKeyword('');
    setPage(1);
  };

  const handleExport = () => {
    exportDecisionLogs(
      buildCompanyDecisionLogExportParams(
        companyId,
        appliedStartDate,
        appliedEndDate,
        searchKeyword,
        searchField,
        sortBy,
        sortDirection,
      ),
    );
  };

  /** 헤더 컬럼 필터 → searchField API 재조회 (page=1) */
  const handleColumnSearch = (key: string) => {
    const nextFilters = applyColumnFilter(key);
    setSearchField(toSearchField(nextFilters));
    setPage(1);
  };

  const handleDetail = (id: number) => {
    setQueryId(id);
    setMode('detail');
  };

  const handleRegister = () => {
    resetForm();
    setQueryId(null);
    setMode('register');
  };

  const handleBack = () => {
    setQueryId(null);
    setMode('list');
    resetForm();
  };

  const handleBackDetail = () => {
    setMode('detail');
  };

  const handleModify = () => {
    setMode('modify');
  };

  const handleDelete = () => {
    if (queryId === null) {
      handleModal({
        isOpen: true,
        contents: '잘못된 접근',
        type: 'error',
        depth: 1,
      });
      return;
    }

    handleModal({
      isOpen: true,
      contents: '해당 판단로그를 삭제하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: () => {
        deleteDecisionLog(
          { companyId: String(companyId), id: String(queryId) },
          {
            onSuccess: () => {
              invalidateDecisionLogQueries();
              closeModal(1);
              setQueryId(null);
              setMode('list');
            },
          },
        );
      },
    });
  };

  const handleRegisterSave = () => {
    postDecisionLog(
      {
        companyId: String(companyId),
        logId,
        inv,
        author,
        content,
      },
      {
        onSuccess: () => {
          invalidateDecisionLogQueries();
          setMode('list');
          resetForm();
        },
      },
    );
  };

  const handleModifySave = () => {
    if (queryId === null) return;

    putDecisionLog(
      {
        companyId: String(companyId),
        id: String(queryId),
        logId,
        inv,
        author,
        content,
      },
      {
        onSuccess: () => {
          invalidateDecisionLogQueries();
          setMode('detail');
        },
      },
    );
  };

  const listContents = decisionLogList?.contents ?? [];
  const totalCount = decisionLogList?.totalCount ?? 0;
  const displayTotalCount = formatDisplayCount(
    totalCount,
    isDecisionLogListFetched,
  );

  const detailCreatedAt = formatCreatedAt(decisionLogDetail?.createdAt);

  const renderFormFields = (formMode: 'register' | 'modify') => (
    <table className='my_table col_table'>
      <colgroup>
        <col style={{ width: '140px' }} />
        <col />
      </colgroup>
      <tbody>
        <tr>
          <th>판단로그 ID</th>
          <td>
            <input
              type='text'
              className='my_input'
              value={logId}
              onChange={(e) => setLogId(e.target.value)}
            />
          </td>
        </tr>
        <tr>
          <th>관련 INV</th>
          <td>
            <input
              type='text'
              className='my_input'
              value={inv}
              onChange={(e) => setInv(e.target.value)}
            />
          </td>
        </tr>
        <tr>
          <th>작성자</th>
          <td>
            <input
              type='text'
              className='my_input'
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </td>
        </tr>
        <tr>
          <th>작성일</th>
          <td>
            {/* 작성일은 서버 created_at 자동 — UI 구조 유지, 입력 비활성 */}
            <DateSinglePicker
              inputClassName='single_date table'
              date={
                formMode === 'modify'
                  ? (decisionLogDetail?.createdAt?.slice(0, 10) ?? '')
                  : ''
              }
              disabled
            />
          </td>
        </tr>
        <tr>
          <th>내용</th>
          <td>
            <input
              type='text'
              className='my_input'
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </td>
        </tr>
      </tbody>
    </table>
  );

  const renderListRow = (
    item: GetCompanyCompanyIdDecisionLogsFormContents,
    index: number,
  ) => {
    if (!item.id) return null;

    const rowNo = getTableRowNumber({
      index,
      page,
      pageSize: LIST_PAGE_SIZE,
      totalCount,
      sortBy,
      sortDirection,
    });

    return (
      <tr
        key={item.id}
        className='pointer'
        onClick={() => handleDetail(item.id!)}
      >
        <td>{rowNo}</td>
        <td className='t-left'>{item.logId ?? '-'}</td>
        <td className='t-left'>{item.content ?? '-'}</td>
        <td className='t-left'>{item.inv ?? '-'}</td>
        <td>{item.author ?? '-'}</td>
        <td>{formatCreatedAt(item.createdAt)}</td>
      </tr>
    );
  };

  return (
    <>
      {mode === 'list' && (
        <>
          <section className='filter_sec mb-20px'>
            <CustomSelectC
              key={`decision-period-filter-${companyId}-${periodPreset}`}
              options={PERIOD_FILTER_OPTIONS}
              onSelect={handlePeriodSelect}
              className='w-160px'
              selectLabel='기간'
            />
            <DateRangePicker
              startDate={draftStartDate}
              endDate={draftEndDate}
              onChange={({ startDate, endDate }) => {
                setDraftStartDate(startDate ?? '');
                setDraftEndDate(endDate ?? '');
                setPeriodPreset('');
              }}
            />
            <article className='filter_contents_wrap'>
              <div className='select-label'>
                <span>검색어</span>
              </div>
              <input
                type='text'
                className='my_input w-240px'
                placeholder='내용/INV/작성자'
                value={typingKeyword}
                onChange={(e) => setTypingKeyword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSearch();
                  }
                }}
              />
            </article>
            <SearchFilterActions
              searchType='button'
              onSearch={handleSearch}
              onReset={handleFilterReset}
            />
          </section>

          <section className='contents_sec border'>
            <div className='contents_header'>
              <p className='c_header_title'>판단로그 목록</p>
              <div className='flex_row_center g-10px'>
                <TotalBtn
                  btnText='엑셀 다운로드'
                  className='line down plr-12px'
                  onClick={handleExport}
                  disabled={isExportPending}
                />
                {canEdit && (
                  <TotalBtn
                    btnText='+ 등록'
                    className='color1 plr-12px'
                    onClick={handleRegister}
                  />
                )}
              </div>
            </div>
            <div className='contents_sec_main'>
              <div className='search_result mb-20px'>
                검색 결과 <b>{displayTotalCount}</b>건
              </div>
              <div className='table_wrap table_border mb-20px'>
                <table className='my_table minw-670px'>
                  <colgroup>
                    <col style={{ width: '70px' }} />
                    <col style={{ width: '13.7%' }} />
                    <col style={{ width: '41%' }} />
                    <col style={{ width: '17.2%' }} />
                    <col style={{ width: '10.3%' }} />
                    <col style={{ width: '12%' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th
                        onClick={() => handleSortColumn('id')}
                        className='pointer'
                      >
                        No.
                        <div
                          className={getListSortClass(
                            'id',
                            sortBy,
                            sortDirection,
                          )}
                        />
                      </th>
                      <th
                        onClick={() => handleSortColumn('logId')}
                        className='pointer'
                      >
                        판단로그 ID
                        <div
                          className={getListSortClass(
                            'logId',
                            sortBy,
                            sortDirection,
                          )}
                        />
                      </th>
                      <th
                        onClick={() => handleSortColumn('content')}
                        className='pointer'
                      >
                        내용
                        <div
                          className={getListSortClass(
                            'content',
                            sortBy,
                            sortDirection,
                          )}
                        />
                      </th>
                      <th
                        onClick={() => handleSortColumn('inv')}
                        className='pointer'
                      >
                        관련 INV
                        <div
                          className={getListSortClass(
                            'inv',
                            sortBy,
                            sortDirection,
                          )}
                        />
                      </th>
                      <th
                        onClick={() => handleSortColumn('author')}
                        className='pointer'
                      >
                        작성자
                        <div
                          className={getListSortClass(
                            'author',
                            sortBy,
                            sortDirection,
                          )}
                        />
                      </th>
                      <th
                        onClick={() => handleSortColumn('createdAt')}
                        className='pointer'
                      >
                        작성일자
                        <div
                          className={getListSortClass(
                            'createdAt',
                            sortBy,
                            sortDirection,
                          )}
                        />
                      </th>
                    </tr>
                    <TableColumnFilterRow
                      columns={FILTER_COLUMNS}
                      values={draftFilters}
                      onChange={setDraftFilter}
                      onSearch={handleColumnSearch}
                    />
                  </thead>
                  <tbody>
                    {listContents.length === 0 &&
                      isDecisionLogListFetched && (
                        <EmptyTr colSpan={6} msg='데이터 자료가 없습니다.' />
                      )}
                    {listContents.map(renderListRow)}
                  </tbody>
                </table>
              </div>
              <div className='contents_bottom_wrap'>
                <PaginationSub
                  totalCount={totalCount}
                  currentPage={page}
                  onChangeCallback={setPage}
                  limit={LIST_PAGE_SIZE}
                />
              </div>
            </div>
          </section>
        </>
      )}

      {mode === 'detail' && (
        <section className='contents_sec border'>
          <div className='contents_header'>
            <p className='c_header_title'>판단로그 상세</p>
            {canDelete && (
              <TotalBtn btnText='삭제' className='red' onClick={handleDelete} />
            )}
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
                    <td>{decisionLogDetail?.logId ?? '-'}</td>
                  </tr>
                  <tr>
                    <th>관련 INV</th>
                    <td>{decisionLogDetail?.inv ?? '-'}</td>
                  </tr>
                  <tr>
                    <th>작성자</th>
                    <td>{decisionLogDetail?.author ?? '-'}</td>
                  </tr>
                  <tr>
                    <th>작성일</th>
                    <td>{detailCreatedAt}</td>
                  </tr>
                  <tr>
                    <th>내용</th>
                    <td>{decisionLogDetail?.content ?? '-'}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className='flex_row_between_center mt-20px'>
              <TotalBtn btnText='목록' className='line2' onClick={handleBack} />
              <div className='flex_row_center g-10px'>
                <TotalBtn
                  btnText='취소'
                  className='lightgrey'
                  onClick={handleBack}
                />
                {canEdit && (
                  <TotalBtn
                    btnText='수정'
                    className='grey1'
                    onClick={handleModify}
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {mode === 'register' && (
        <section className='contents_sec border'>
          <div className='contents_header'>
            <p className='c_header_title'>판단로그 등록</p>
          </div>
          <div className='contents_sec_main'>
            <div className='table_wrap table_border'>
              {renderFormFields('register')}
            </div>

            <div className='flex_row_between_center mt-20px'>
              <TotalBtn btnText='목록' className='line2' onClick={handleBack} />
              <div className='flex_row_center g-10px'>
                <TotalBtn
                  btnText='취소'
                  className='lightgrey'
                  onClick={handleBack}
                />
                {canEdit && (
                  <TotalBtn
                    btnText='저장'
                    className='color1'
                    onClick={handleRegisterSave}
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {mode === 'modify' && (
        <section className='contents_sec border'>
          <div className='contents_header'>
            <p className='c_header_title'>판단로그 수정</p>
          </div>
          <div className='contents_sec_main'>
            <div className='table_wrap table_border'>
              {renderFormFields('modify')}
            </div>

            <div className='flex_row_between_center mt-20px'>
              <TotalBtn
                btnText='목록'
                className='line2'
                onClick={handleBackDetail}
              />
              <div className='flex_row_center g-10px'>
                <TotalBtn
                  btnText='취소'
                  className='lightgrey'
                  onClick={handleBackDetail}
                />
                {canEdit && (
                  <TotalBtn
                    btnText='저장'
                    className='color1'
                    onClick={handleModifySave}
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default Tab3;
