/**
 * @file 업체관리 Tab5 — 룰 관리 (목록·상세·등록·수정)
 * @description GET/POST/PUT/DELETE /api/company/{companyId}/rules
 * @see Tab3.tsx — list/detail/register/modify 패턴
 */
import { useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useEffect, useMemo, useState } from 'react';
import SearchFilterActions from '../../../../../common/components/button/SearchFilterActions';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import DateRangePicker from '../../../../../common/components/datepicker/DateRangePicker';
import EmptyTr from '../../../../../common/components/empty/EmptyTr';
import PaginationSub from '../../../../../common/components/pagination/PaginationSub';
import CustomSelectC from '../../../../../common/components/selectbox/CustomSelectC';
import TableColumnFilterRow, {
  buildTableFilterColumns,
} from '../../../../../common/components/table/TableColumnFilterRow';
import { useMenuPermission } from '../../../../../common/hooks/useMenuPermission';
import { useModal } from '../../../../../common/hooks/useModal';
import { useTableColumnFilters } from '../../../../../common/hooks/useTableColumnFilters';
import {
  formatDisplayCount,
  formatNumberComma,
} from '../../../../../common/utils/format';
import {
  fromSearchField,
  SearchFieldItem,
  toSearchField,
} from '../../../../../common/utils/searchField';
import { getTableRowNumber } from '../../../../../common/utils/tableRowNumber';
import { useDeleteCompanyCompanyIdRulesId } from '../../../../../hooks/룰관리/useDeleteCompanyCompanyIdRulesId';
import { useGetCompanyCompanyIdRules } from '../../../../../hooks/룰관리/useGetCompanyCompanyIdRules';
import { useGetCompanyCompanyIdRulesId } from '../../../../../hooks/룰관리/useGetCompanyCompanyIdRulesId';
import { usePostCompanyCompanyIdRules } from '../../../../../hooks/룰관리/usePostCompanyCompanyIdRules';
import { usePutCompanyCompanyIdRules } from '../../../../../hooks/룰관리/usePutCompanyCompanyIdRules';
import { GetCompanyCompanyIdRulesFormContents } from '../../../../../interfaces/룰관리';
import { getListSortClass, getNextListSort } from '../../hooks/listSort';

const LIST_PAGE_SIZE = 10;

const PERIOD_FILTER_OPTIONS = [
  { value: '1', label: '1개월' },
  { value: '', label: '전체' },
];

const RULE_LIST_SORT_COLUMNS = [
  { id: 'id', label: 'No.' },
  { id: 'condition', label: 'Condition', align: 'left' as const },
  { id: 'riskScore', label: 'RiskScore', align: 'right' as const },
  { id: 'weight', label: 'Weight', align: 'right' as const },
  { id: 'detail', label: '상세', align: 'left' as const },
  { id: 'purpose', label: '목적', align: 'left' as const },
];

const FILTER_COLUMNS = buildTableFilterColumns(RULE_LIST_SORT_COLUMNS);
const FILTER_KEYS = FILTER_COLUMNS.map((column) => column.key);

const buildOneMonthRange = () => ({
  startDate: dayjs().subtract(1, 'month').format('YYYY-MM-DD'),
  endDate: dayjs().format('YYYY-MM-DD'),
});

const RuleManagementPanel = ({ companyId }: { companyId: number }) => {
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

  const [ruleId, setRuleId] = useState('');
  const [condition, setCondition] = useState('');
  const [riskScore, setRiskScore] = useState('');
  const [weight, setWeight] = useState('');
  const [detail, setDetail] = useState('');
  const [purpose, setPurpose] = useState('');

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

  const { data: ruleList, isFetched: isRuleListFetched } =
    useGetCompanyCompanyIdRules(listParams);

  const { data: ruleDetail } = useGetCompanyCompanyIdRulesId(
    queryId ? { companyId: String(companyId), id: String(queryId) } : undefined,
  );

  const { mutate: postRule } = usePostCompanyCompanyIdRules(1);
  const { mutate: putRule } = usePutCompanyCompanyIdRules(1);
  const { mutate: deleteRule } = useDeleteCompanyCompanyIdRulesId(1);

  const invalidateRuleQueries = () => {
    qc.invalidateQueries({ queryKey: ['getCompanyCompanyIdRules'] });
    qc.invalidateQueries({ queryKey: ['getCompanyCompanyIdRulesId'] });
  };

  const resetForm = () => {
    setRuleId('');
    setCondition('');
    setRiskScore('');
    setWeight('');
    setDetail('');
    setPurpose('');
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

  useEffect(() => {
    setMode('list');
    setQueryId(null);
    resetFilters();
    resetForm();
  }, [companyId]);

  useEffect(() => {
    if (mode !== 'modify' || !ruleDetail) return;
    setRuleId(ruleDetail.ruleId ?? '');
    setCondition(ruleDetail.condition ?? '');
    setRiskScore(
      ruleDetail.riskScore != null ? String(ruleDetail.riskScore) : '',
    );
    setWeight(ruleDetail.weight != null ? String(ruleDetail.weight) : '');
    setDetail(ruleDetail.detail ?? '');
    setPurpose(ruleDetail.purpose ?? '');
  }, [mode, ruleDetail]);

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

  const handleDraftStartDateChange = (date?: string) => {
    setDraftStartDate(date ?? '');
  };

  const handleDraftEndDateChange = (date?: string) => {
    setDraftEndDate(date ?? '');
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
    if (ruleDetail?.commonRule) return;
    setMode('modify');
  };

  const handleDelete = () => {
    if (queryId === null || ruleDetail?.commonRule) return;

    handleModal({
      isOpen: true,
      contents: '해당 룰을 삭제하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: () => {
        deleteRule(
          { companyId: String(companyId), id: String(queryId) },
          {
            onSuccess: () => {
              invalidateRuleQueries();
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
    postRule(
      {
        companyId: String(companyId),
        ruleId,
        condition,
        riskScore,
        weight,
        detail,
        purpose,
      },
      {
        onSuccess: () => {
          invalidateRuleQueries();
          setMode('list');
          resetForm();
        },
      },
    );
  };

  const handleModifySave = () => {
    if (queryId === null) return;

    putRule(
      {
        companyId: String(companyId),
        id: String(queryId),
        ruleId,
        condition,
        riskScore,
        weight,
        detail,
        purpose,
      },
      {
        onSuccess: () => {
          invalidateRuleQueries();
          setMode('detail');
        },
      },
    );
  };

  const listContents = ruleList?.contents ?? [];
  const totalCount = ruleList?.totalCount ?? 0;
  const displayTotalCount = formatDisplayCount(totalCount, isRuleListFetched);
  const isCommonRule = ruleDetail?.commonRule === true;

  const renderFormFields = (formMode: 'register' | 'modify') => (
    <table className='my_table col_table'>
      <colgroup>
        <col style={{ width: '140px' }} />
        <col />
      </colgroup>
      <tbody>
        <tr>
          <th>Rule ID</th>
          <td>
            <input
              type='text'
              className='my_input'
              value={ruleId}
              onChange={(e) => setRuleId(e.target.value)}
            />
          </td>
        </tr>
        <tr>
          <th>Risk Score</th>
          <td>
            <input
              type='text'
              className='my_input'
              value={riskScore}
              onChange={(e) => setRiskScore(e.target.value)}
            />
          </td>
        </tr>
        <tr>
          <th>Condition</th>
          <td>
            <input
              type='text'
              className='my_input'
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
            />
          </td>
        </tr>
        <tr>
          <th>Weight</th>
          <td>
            <input
              type='text'
              className='my_input'
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </td>
        </tr>
        <tr>
          <th>상세</th>
          <td>
            <input
              type='text'
              className='my_input'
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
            />
          </td>
        </tr>
        <tr>
          <th>목적</th>
          <td>
            <input
              type='text'
              className='my_input'
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
            />
          </td>
        </tr>
      </tbody>
    </table>
  );

  return (
    <>
      {mode === 'list' && (
        <section className='filter_sec mb-20px'>
          <CustomSelectC
            key={`rule-period-filter-${companyId}-${periodPreset}`}
            options={PERIOD_FILTER_OPTIONS}
            onSelect={handlePeriodSelect}
            className='w-160px'
            selectLabel='기간'
          />
          <DateRangePicker
            startDate={draftStartDate}
            endDate={draftEndDate}
            onChangeStart={handleDraftStartDateChange}
            onChangeEnd={handleDraftEndDateChange}
          />
          <article className='filter_contents_wrap'>
            <div className='select-label'>
              <span>검색어</span>
            </div>
            <input
              type='text'
              className='my_input w-240px'
              placeholder='Condition/상세/목적'
              value={typingKeyword}
              onChange={(e) => setTypingKeyword(e.target.value)}
            />
          </article>
          <SearchFilterActions
            searchType='button'
            onSearch={handleSearch}
            onReset={handleFilterReset}
          />
        </section>
      )}

      {mode === 'list' && (
        <section className='contents_sec border'>
          <div className='contents_header'>
            <p className='c_header_title'>룰 목록</p>
            {canEdit && (
              <TotalBtn
                btnText='+ 등록'
                className='color1 plr-12px'
                onClick={handleRegister}
              />
            )}
          </div>
          <div className='contents_sec_main'>
            <div className='search_result mb-20px'>
              검색 결과 <b>{displayTotalCount}</b>건
            </div>
            <div className='table_wrap table_border mb-20px'>
              <table className='my_table minw-670px'>
                <colgroup>
                  <col style={{ width: '70px' }} />
                  <col style={{ width: '33.6%' }} />
                  <col style={{ width: '8.6%' }} />
                  <col style={{ width: '8.6%' }} />
                  <col style={{ width: '21.5%' }} />
                  <col style={{ width: '21.5%' }} />
                </colgroup>
                <thead>
                  <tr>
                    {RULE_LIST_SORT_COLUMNS.map((column) => (
                      <th
                        key={column.id}
                        className='pointer'
                        onClick={() => handleSortColumn(column.id)}
                      >
                        {column.label}
                        <div
                          className={getListSortClass(
                            column.id,
                            sortBy,
                            sortDirection,
                          )}
                        />
                      </th>
                    ))}
                  </tr>
                  <TableColumnFilterRow
                    columns={FILTER_COLUMNS}
                    values={draftFilters}
                    onChange={setDraftFilter}
                    onSearch={handleColumnSearch}
                  />
                </thead>
                <tbody>
                  {listContents.length > 0 ? (
                    listContents.map(
                      (
                        row: GetCompanyCompanyIdRulesFormContents,
                        i: number,
                      ) => (
                        <tr
                          key={row.id ?? i}
                          className='pointer'
                          onClick={() => row.id != null && handleDetail(row.id)}
                        >
                          <td>
                            {getTableRowNumber({
                              index: i,
                              page,
                              pageSize: LIST_PAGE_SIZE,
                              totalCount,
                              sortBy,
                              sortDirection,
                            })}
                          </td>
                          <td className='t-left'>
                            {row.commonRule && (
                              <div className='badge grey2 mr-8px'>공통</div>
                            )}
                            {row.condition ?? '-'}
                          </td>
                          <td className='t-right'>
                            {formatNumberComma(row.riskScore)}
                          </td>
                          <td className='t-right'>
                            {formatNumberComma(row.weight)}
                          </td>
                          <td className='t-left'>{row.detail ?? '-'}</td>
                          <td className='t-left'>{row.purpose ?? '-'}</td>
                        </tr>
                      ),
                    )
                  ) : (
                    <EmptyTr colSpan={RULE_LIST_SORT_COLUMNS.length} />
                  )}
                </tbody>
              </table>
            </div>
            <div className='contents_bottom_wrap'>
              <PaginationSub
                totalCount={totalCount}
                currentPage={page}
                onChangeCallback={setPage}
              />
            </div>
          </div>
        </section>
      )}

      {mode === 'detail' && (
        <section className='contents_sec border'>
          <div className='contents_header'>
            <p className='c_header_title'>룰 상세</p>
            {!isCommonRule && canDelete && (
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
                    <th>Rule ID</th>
                    <td>{ruleDetail?.ruleId ?? '-'}</td>
                  </tr>
                  <tr>
                    <th>Risk Score</th>
                    <td>{formatNumberComma(ruleDetail?.riskScore)}</td>
                  </tr>
                  <tr>
                    <th>Condition</th>
                    <td>{ruleDetail?.condition ?? '-'}</td>
                  </tr>
                  <tr>
                    <th>Weight</th>
                    <td>{formatNumberComma(ruleDetail?.weight)}</td>
                  </tr>
                  <tr>
                    <th>상세</th>
                    <td>{ruleDetail?.detail ?? '-'}</td>
                  </tr>
                  <tr>
                    <th>목적</th>
                    <td>{ruleDetail?.purpose ?? '-'}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {isCommonRule && (
              <p className='grey_guide mt-20px'>공통 룰 · 수정 불가</p>
            )}

            <div className='flex_row_between_center mt-20px'>
              <TotalBtn btnText='목록' className='line2' onClick={handleBack} />
              <div className='flex_row_center g-10px'>
                <TotalBtn
                  btnText='취소'
                  className='lightgrey'
                  onClick={handleBack}
                />
                {!isCommonRule && canEdit && (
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
            <p className='c_header_title'>룰 등록</p>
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
            <p className='c_header_title'>룰 수정</p>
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

export default RuleManagementPanel;
