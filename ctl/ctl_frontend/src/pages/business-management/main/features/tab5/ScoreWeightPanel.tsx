/**
 * @file 업체관리 Tab5 — 룰별 스코어/가중치 설정
 * @description 목록 조회 후 업체 전용 룰만 행별 PUT /api/company/{companyId}/rules
 */
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { putCompanyCompanyIdRulesApi } from '../../../../../apis/룰관리';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../../common/components/empty/EmptyTr';
import PaginationSub from '../../../../../common/components/pagination/PaginationSub';
import TableColumnFilterRow, {
  buildTableFilterColumns,
} from '../../../../../common/components/table/TableColumnFilterRow';
import { useModal } from '../../../../../common/hooks/useModal';
import { useTableColumnFilters } from '../../../../../common/hooks/useTableColumnFilters';
import { formatDisplayCount } from '../../../../../common/utils/format';
import {
  fromSearchField,
  SearchFieldItem,
  toSearchField,
} from '../../../../../common/utils/searchField';
import { getTableRowNumber } from '../../../../../common/utils/tableRowNumber';
import { useGetCompanyCompanyIdRules } from '../../../../../hooks/룰관리/useGetCompanyCompanyIdRules';
import { GetCompanyCompanyIdRulesFormContents } from '../../../../../interfaces/룰관리';
import { useMenuPermission } from '../../../../../common/hooks/useMenuPermission';
import { getListSortClass, getNextListSort } from '../../hooks/listSort';

type ScoreWeightRow = {
  riskScore: string;
  weight: string;
};

const LIST_PAGE_SIZE = 10;

const SCORE_WEIGHT_LIST_SORT_COLUMNS = [
  { id: 'id', label: 'No.' },
  { id: 'ruleId', label: 'Rule_ID' },
  { id: 'condition', label: '검증 조건' },
  { id: 'riskScore', label: 'Risk score' },
  { id: 'weight', label: '가중치' },
];

const FILTER_COLUMNS = buildTableFilterColumns(SCORE_WEIGHT_LIST_SORT_COLUMNS);
const FILTER_KEYS = FILTER_COLUMNS.map((column) => column.key);

const buildRowKey = (row: GetCompanyCompanyIdRulesFormContents) =>
  String(row.id ?? '');

const ScoreWeightPanel = ({ companyId }: { companyId: number }) => {
  const qc = useQueryClient();

  const { canEdit } = useMenuPermission(9);
  const { alertModal, errorModal } = useModal();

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
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('');
  const [draftRows, setDraftRows] = useState<Record<string, ScoreWeightRow>>(
    {},
  );
  // 페이지 이동 시에도 저장 대상 행 메타를 유지 (현재 페이지 listContents만으로는 전체 변경분 비교 불가)
  const [rowsByKey, setRowsByKey] = useState<
    Record<string, GetCompanyCompanyIdRulesFormContents>
  >({});
  const [isSaving, setIsSaving] = useState(false);

  const listParams = {
    companyId: String(companyId),
    page: String(page),
    size: String(LIST_PAGE_SIZE),
    sortBy,
    sortDirection,
    searchField,
  };

  const { data: ruleList, isFetched: isRuleListFetched } =
    useGetCompanyCompanyIdRules(listParams);

  const listContents = ruleList?.contents ?? [];
  const totalCount = ruleList?.totalCount ?? listContents.length;
  const displayTotalCount = formatDisplayCount(totalCount, isRuleListFetched);

  // 업체 변경 시 목록·편집·정렬·컬럼 필터 상태 초기화
  useEffect(() => {
    setPage(1);
    setSortBy('');
    setSortDirection('');
    setSearchField([]);
    resetColumnFilters();
    setDraftRows({});
    setRowsByKey({});
  }, [companyId]);

  /** 헤더 컬럼 필터 → searchField API 재조회 (page=1) */
  const handleColumnSearch = (key: string) => {
    const nextFilters = applyColumnFilter(key);
    setSearchField(toSearchField(nextFilters));
    setPage(1);
  };

  const handleSortColumn = (columnId: string) => {
    const next = getNextListSort(columnId, sortBy, sortDirection);
    setSortBy(next.sortBy);
    setSortDirection(next.sortDirection);
    setPage(1);
  };

  // API 응답 → 방문한 페이지 행 메타 누적, draft는 미편집 키만 API 값으로 초기화
  useEffect(() => {
    setRowsByKey((prev) => {
      const next = { ...prev };
      listContents.forEach((row: GetCompanyCompanyIdRulesFormContents) => {
        const key = buildRowKey(row);
        if (!key) return;
        next[key] = row;
      });
      return next;
    });

    setDraftRows((prev) => {
      const next = { ...prev };
      listContents.forEach((row: GetCompanyCompanyIdRulesFormContents) => {
        const key = buildRowKey(row);
        if (!key || key in next) return;
        next[key] = {
          riskScore: row.riskScore != null ? String(row.riskScore) : '',
          weight: row.weight != null ? String(row.weight) : '',
        };
      });
      return next;
    });
  }, [listContents]);

  const changedRows = useMemo(
    () =>
      Object.values(rowsByKey).filter((row) => {
        if (row.commonRule || row.id == null) return false;
        const key = buildRowKey(row);
        const draft = draftRows[key];
        if (!draft) return false;
        const origScore = row.riskScore != null ? String(row.riskScore) : '';
        const origWeight = row.weight != null ? String(row.weight) : '';
        return draft.riskScore !== origScore || draft.weight !== origWeight;
      }),
    [rowsByKey, draftRows],
  );

  const handleFieldChange = (
    row: GetCompanyCompanyIdRulesFormContents,
    field: keyof ScoreWeightRow,
    value: string,
  ) => {
    const key = buildRowKey(row);
    if (!key) return;
    setDraftRows((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        [field]: value,
      },
    }));
  };

  /** 변경된 업체 룰만 순차 PUT (일괄 API 미제공, 페이지네이션 전체 누적분) */
  const handleSave = async () => {
    if (changedRows.length === 0) {
      alertModal('변경된 항목이 없습니다.', 1);
      return;
    }

    setIsSaving(true);
    try {
      for (const row of changedRows) {
        const key = buildRowKey(row);
        const draft = draftRows[key];
        const res = await putCompanyCompanyIdRulesApi({
          companyId: String(companyId),
          id: String(row.id),
          ruleId: row.ruleId ?? '',
          condition: row.condition ?? '',
          riskScore: draft.riskScore,
          weight: draft.weight,
          detail: row.detail ?? '',
          purpose: row.purpose ?? '',
        });

        if (res?.data?.code !== '0000') {
          throw new Error(res?.data?.message ?? '저장에 실패했습니다.');
        }
      }

      setDraftRows({});
      setRowsByKey({});
      qc.invalidateQueries({ queryKey: ['getCompanyCompanyIdRules'] });
      alertModal('저장되었습니다.', 1);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : '에러가 발생했습니다.';
      errorModal(message, 1);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className='contents_sec border'>
      <div className='contents_header'>
        <p className='c_header_title'>룰 목록</p>
      </div>
      <div className='contents_sec_main'>
        <div className='search_result mb-20px'>
          검색 결과 <b>{displayTotalCount}</b>건
        </div>
        <div className='table_wrap table_border mb-20px'>
          <table className='my_table'>
            <colgroup>
              <col style={{ width: '70px' }} />
              <col style={{ width: '19%' }} />
              <col style={{ width: '51%' }} />
              <col style={{ width: '12.8%' }} />
              <col style={{ width: '12.8%' }} />
            </colgroup>
            <thead>
              <tr>
                {SCORE_WEIGHT_LIST_SORT_COLUMNS.map((column) => (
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
                  (row: GetCompanyCompanyIdRulesFormContents, i: number) => {
                    const key = buildRowKey(row);
                    const draft = draftRows[key];
                    const readOnly = row.commonRule === true;

                    return (
                      <tr key={row.id ?? i}>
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
                          {row.ruleId ?? '-'}
                        </td>
                        <td className='t-left'>{row.condition ?? '-'}</td>
                        <td>
                          <input
                            type='text'
                            className='my_input'
                            value={draft?.riskScore ?? ''}
                            disabled={readOnly || !canEdit}
                            onChange={(e) =>
                              handleFieldChange(
                                row,
                                'riskScore',
                                e.target.value,
                              )
                            }
                          />
                        </td>
                        <td>
                          <input
                            type='text'
                            className='my_input'
                            value={draft?.weight ?? ''}
                            disabled={readOnly || !canEdit}
                            onChange={(e) =>
                              handleFieldChange(row, 'weight', e.target.value)
                            }
                          />
                        </td>
                      </tr>
                    );
                  },
                )
              ) : (
                <EmptyTr colSpan={SCORE_WEIGHT_LIST_SORT_COLUMNS.length} />
              )}
            </tbody>
          </table>
        </div>
        <div className='main_foot_sec'>
          <div className='lef' />
          <div className='contents_bottom_wrap'>
            <PaginationSub
              totalCount={totalCount}
              currentPage={page}
              onChangeCallback={setPage}
              limit={LIST_PAGE_SIZE}
            />
          </div>
          <div className='right'>
            {canEdit && (
              <TotalBtn
                btnText='저장'
                className='color1'
                disabled={isSaving}
                onClick={handleSave}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScoreWeightPanel;
