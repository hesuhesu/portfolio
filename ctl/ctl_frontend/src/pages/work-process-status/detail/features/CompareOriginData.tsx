import { useEffect, useMemo, useState, type ReactNode } from 'react';
import EmptyTr from '../../../../common/components/empty/EmptyTr';
import TableColumnFilterRow from '../../../../common/components/table/TableColumnFilterRow';
import { useTableColumnFilters } from '../../../../common/hooks/useTableColumnFilters';
import { filterRowsByColumnFilters } from '../../../../common/utils/filterRowsByColumnFilters';
import {
  formatDisplayDateTime,
  formatNumberComma,
} from '../../../../common/utils/format';
import {
  asOriginDataComparisonItems,
  WorkProgressOriginDataComparisonItem,
  WorkProgressOriginDataComparisons,
  WorkProgressOriginDataMaterialLine,
} from '../hooks/workProgressOriginDataTypes';
import {
  displayOriginDataValue,
  formatInvInternalDetailText,
  getNextWorkProgressOriginDataSort,
  getWorkProgressOriginDataSortClass,
  sortWorkProgressOriginDataItems,
  WorkProgressOriginDataSortBy,
} from '../hooks/workProgressOriginDataSort';
import {
  groupOriginDataItemsByFieldKey,
  groupPartOriginDataItems,
  shouldShowOriginDataGroupLabel,
} from '../hooks/workProgressOriginDataGrouping';
import {
  formatRecentDeclarationMatchPeriod,
  getRecentDeclarationMatchLineLabel,
  toRecentDeclarationComparisonItems,
  WorkProgressRecentDeclarationMatches,
} from '../hooks/workProgressRecentDeclarationTypes';
import {
  getPrevalidationLineLabel,
  getPrevalidationRowLabel,
  toPrevalidationComparisonItems,
  WorkProgressDeclarationPrevalidation,
} from '../hooks/workProgressDeclarationPrevalidationTypes';
import {
  CompareOriginDataTab,
  getVisibleCompareOriginDataTabs,
  hasBlPlOriginData,
  hasInvDrOriginData,
  hasPartOriginData,
} from '../hooks/workProgressOriginDataTabs';

const MatchResultIcon = ({ matched }: { matched?: boolean }) => {
  if (matched === true) {
    return (
      <div className='result_ico pass' role='img' aria-label='검증 일치' />
    );
  }
  if (matched === false) {
    return (
      <div className='result_ico fail' role='img' aria-label='검증 불일치' />
    );
  }
  return null;
};

const OriginDataSortableTh = ({
  columnId,
  label,
  align,
  sortBy,
  sortDirection,
  onSort,
}: {
  columnId: WorkProgressOriginDataSortBy;
  label: string;
  align?: 'left' | 'right';
  sortBy: WorkProgressOriginDataSortBy | '';
  sortDirection: 'ASC' | 'DESC' | '';
  onSort: (columnId: WorkProgressOriginDataSortBy) => void;
}) => (
  <th
    className={align === 'right' ? 't-right' : undefined}
    onClick={() => onSort(columnId)}
  >
    {label}
    <div
      className={getWorkProgressOriginDataSortClass(
        columnId,
        sortBy,
        sortDirection,
      )}
    />
  </th>
);

const originDataRowKey = (
  row: WorkProgressOriginDataComparisonItem,
  index: number,
) => `${row.fieldKey ?? 'row'}-${index}`;

const INV_DR_FILTER_COLUMNS = [
  { key: 'fieldLabel' },
  { key: 'matched' },
  { key: 'leftValue' },
  { key: 'rightValue' },
];
const INV_DR_FILTER_KEYS = INV_DR_FILTER_COLUMNS.map((column) => column.key);

const BL_PL_FILTER_COLUMNS = [
  { key: 'fieldLabel' },
  { key: 'matched' },
  { key: 'leftValue' },
  { key: 'rightFieldLabel' },
  { key: 'rightValue' },
];
const BL_PL_FILTER_KEYS = BL_PL_FILTER_COLUMNS.map((column) => column.key);

const PART_FILTER_COLUMNS = [
  { key: 'fieldLabel' },
  { key: 'matched' },
  { key: 'leftValue' },
  { key: 'masterFieldLabel' },
  { key: 'rightValue' },
];
const PART_FILTER_KEYS = PART_FILTER_COLUMNS.map((column) => column.key);

const InvDrComparisonTable = ({
  items,
  isLoading,
  rowKeyPrefix,
  sortBy,
  sortDirection,
  onSort,
  leftValueLabel = 'Invoice (OCR)',
  rightValueLabel = 'Daily Report 또는 B/L 내용 등',
}: {
  items: WorkProgressOriginDataComparisonItem[];
  isLoading?: boolean;
  rowKeyPrefix: string;
  sortBy: WorkProgressOriginDataSortBy | '';
  sortDirection: 'ASC' | 'DESC' | '';
  onSort: (columnId: WorkProgressOriginDataSortBy) => void;
  leftValueLabel?: string;
  rightValueLabel?: string;
}) => {
  const { draftFilters, setDraftFilter, applyColumnFilter, appliedFilters } =
    useTableColumnFilters(INV_DR_FILTER_KEYS);
  // 클라이언트 필터: INV/DR 비교 로컬 데이터
  const visibleItems = useMemo(
    () => filterRowsByColumnFilters(items, appliedFilters),
    [items, appliedFilters],
  );

  return (
    <div className='table_wrap table_border'>
      <table className='my_table'>
        <colgroup>
          <col style={{ width: '18%' }} />
          <col style={{ width: '95px' }} />
          <col style={{ width: '34%' }} />
          <col style={{ width: '34%' }} />
        </colgroup>
        <thead>
          <tr>
            <OriginDataSortableTh
              columnId='fieldLabel'
              label='항목'
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
            <OriginDataSortableTh
              columnId='matched'
              label='결과'
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
            <OriginDataSortableTh
              columnId='leftValue'
              label={leftValueLabel}
              align='right'
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
            <OriginDataSortableTh
              columnId='rightValue'
              label={rightValueLabel}
              align='right'
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
          </tr>
          <TableColumnFilterRow
            columns={INV_DR_FILTER_COLUMNS}
            values={draftFilters}
            onChange={setDraftFilter}
            onSearch={applyColumnFilter}
          />
        </thead>
        <tbody>
          {!isLoading && visibleItems.length === 0 && <EmptyTr colSpan={4} />}
          {visibleItems.map((row, index) => (
            <tr key={`${rowKeyPrefix}-${originDataRowKey(row, index)}`}>
              <td className='t-left'>{displayOriginDataValue(row.fieldLabel)}</td>
              <td>
                <MatchResultIcon matched={row.matched} />
              </td>
              <td className='t-right'>
                {displayOriginDataValue(row.leftValue, row.fieldKey)}
              </td>
              <td className='t-right'>
                {displayOriginDataValue(row.rightValue, row.fieldKey)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const getMaterialLineLabel = (
  line: WorkProgressOriginDataMaterialLine,
  lineIndex: number,
) => {
  const parts = [
    line.lineNo?.trim() ? `Line ${line.lineNo}` : '',
    line.materialNo?.trim() ?? '',
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(' · ') : `라인 ${lineIndex + 1}`;
};

const BlPlComparisonTable = ({
  items,
  isLoading,
  rowKeyPrefix,
  sortBy,
  sortDirection,
  onSort,
}: {
  items: WorkProgressOriginDataComparisonItem[];
  isLoading?: boolean;
  rowKeyPrefix: string;
  sortBy: WorkProgressOriginDataSortBy | '';
  sortDirection: 'ASC' | 'DESC' | '';
  onSort: (columnId: WorkProgressOriginDataSortBy) => void;
}) => {
  const { draftFilters, setDraftFilter, applyColumnFilter, appliedFilters } =
    useTableColumnFilters(BL_PL_FILTER_KEYS);
  // 클라이언트 필터: B/L·P/L 비교 로컬 데이터
  const visibleItems = useMemo(
    () => filterRowsByColumnFilters(items, appliedFilters),
    [items, appliedFilters],
  );

  return (
    <div className='table_wrap table_border'>
      <table className='my_table'>
        <colgroup>
          <col style={{ width: '18%' }} />
          <col style={{ width: '10%' }} />
          <col style={{ width: '25%' }} />
          <col style={{ width: '18%' }} />
          <col style={{ width: '25%' }} />
        </colgroup>
        <thead>
          <tr>
            <OriginDataSortableTh
              columnId='fieldLabel'
              label='항목'
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
            <OriginDataSortableTh
              columnId='matched'
              label='결과'
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
            <OriginDataSortableTh
              columnId='leftValue'
              label='B/L (OCR)'
              align='right'
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
            <OriginDataSortableTh
              columnId='fieldLabel'
              label='항목'
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
            <OriginDataSortableTh
              columnId='rightValue'
              label='P/L (합산)'
              align='right'
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
          </tr>
          <TableColumnFilterRow
            columns={BL_PL_FILTER_COLUMNS}
            values={draftFilters}
            onChange={setDraftFilter}
            onSearch={applyColumnFilter}
          />
        </thead>
        <tbody>
          {!isLoading && visibleItems.length === 0 && <EmptyTr colSpan={5} />}
          {visibleItems.map((row, index) => (
            <tr key={`${rowKeyPrefix}-${originDataRowKey(row, index)}`}>
              <td className='t-left'>{displayOriginDataValue(row.fieldLabel)}</td>
              <td>
                <MatchResultIcon matched={row.matched} />
              </td>
              <td className='t-right'>
                {displayOriginDataValue(row.leftValue, row.fieldKey)}
              </td>
              <td className='t-left'>
                {displayOriginDataValue(row.rightFieldLabel ?? row.fieldLabel)}
              </td>
              <td className='t-right'>
                {displayOriginDataValue(row.rightValue, row.fieldKey)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const PartComparisonTable = ({
  items,
  isLoading,
  rowKeyPrefix,
  sortBy,
  sortDirection,
  onSort,
  leftValueLabel,
  rightValueLabel,
  renderRightValue,
}: {
  items: WorkProgressOriginDataComparisonItem[];
  isLoading?: boolean;
  rowKeyPrefix: string;
  sortBy: WorkProgressOriginDataSortBy | '';
  sortDirection: 'ASC' | 'DESC' | '';
  onSort: (columnId: WorkProgressOriginDataSortBy) => void;
  leftValueLabel: string;
  rightValueLabel: string;
  renderRightValue: (row: WorkProgressOriginDataComparisonItem) => ReactNode;
}) => {
  const { draftFilters, setDraftFilter, applyColumnFilter, appliedFilters } =
    useTableColumnFilters(PART_FILTER_KEYS);
  // 클라이언트 필터: Part 비교 로컬 데이터
  const visibleItems = useMemo(
    () => filterRowsByColumnFilters(items, appliedFilters),
    [items, appliedFilters],
  );

  return (
    <div className='table_wrap table_border'>
      <table className='my_table'>
        <colgroup>
          <col style={{ width: '22%' }} />
          <col style={{ width: '12%' }} />
          <col style={{ width: '27%' }} />
          <col style={{ width: '12%' }} />
          <col style={{ width: '30%' }} />
        </colgroup>
        <thead>
          <tr>
            <OriginDataSortableTh
              columnId='fieldLabel'
              label='항목'
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
            <OriginDataSortableTh
              columnId='matched'
              label='결과'
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
            <OriginDataSortableTh
              columnId='leftValue'
              label={leftValueLabel}
              align='right'
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
            <OriginDataSortableTh
              columnId='fieldLabel'
              label='항목'
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
            <OriginDataSortableTh
              columnId='rightValue'
              label={rightValueLabel}
              align='right'
              sortBy={sortBy}
              sortDirection={sortDirection}
              onSort={onSort}
            />
          </tr>
          <TableColumnFilterRow
            columns={PART_FILTER_COLUMNS}
            values={draftFilters}
            onChange={setDraftFilter}
            onSearch={applyColumnFilter}
          />
        </thead>
        <tbody>
          {!isLoading && visibleItems.length === 0 && <EmptyTr colSpan={5} />}
          {visibleItems.map((row, index) => (
            <tr key={`${rowKeyPrefix}-${originDataRowKey(row, index)}`}>
              <td className='t-left'>{displayOriginDataValue(row.fieldLabel)}</td>
              <td>
                <MatchResultIcon matched={row.matched} />
              </td>
              <td className='t-right'>
                {displayOriginDataValue(
                  row.currentValue ?? row.leftValue,
                  row.fieldKey,
                )}
              </td>
              <td className='t-left'>
                {displayOriginDataValue(row.masterFieldLabel)}
              </td>
              <td className='t-right'>{renderRightValue(row)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// 원본 데이터 비교 — 응답 유무에 따라 탭 노출
const CompareOriginData = ({
  originDataComparisons,
  recentDeclarationMatches,
  declarationPrevalidation,
  isLoading,
}: {
  originDataComparisons?: WorkProgressOriginDataComparisons;
  recentDeclarationMatches?: WorkProgressRecentDeclarationMatches;
  declarationPrevalidation?: WorkProgressDeclarationPrevalidation | null;
  isLoading?: boolean;
}) => {
  const data = originDataComparisons;

  const visibleTabs = useMemo(
    () =>
      getVisibleCompareOriginDataTabs({
        originDataComparisons: data,
        recentDeclarationMatches,
        declarationPrevalidation,
        isLoading,
      }),
    [data, recentDeclarationMatches, declarationPrevalidation, isLoading],
  );

  const [activeTab, setActiveTab] = useState<CompareOriginDataTab>('INV_DR');
  const [sortBy, setSortBy] = useState<WorkProgressOriginDataSortBy | ''>('');
  const [sortDirection, setSortDirection] = useState<'ASC' | 'DESC' | ''>('');

  // 노출 탭이 바뀌면 현재 탭이 사라졌을 때 첫 탭으로 이동
  useEffect(() => {
    if (visibleTabs.length === 0) return;
    if (!visibleTabs.some((tab) => tab.id === activeTab)) {
      setActiveTab(visibleTabs[0].id);
      setSortBy('');
      setSortDirection('');
    }
  }, [visibleTabs, activeTab]);

  const invDrHeaderItems = useMemo(
    () =>
      sortWorkProgressOriginDataItems(
        data?.invDr?.headerItems ?? [],
        sortBy,
        sortDirection,
      ),
    [data?.invDr?.headerItems, sortBy, sortDirection],
  );
  const invDrMaterialLines = data?.invDr?.materialLines ?? [];
  const blPlItems = useMemo(
    () => asOriginDataComparisonItems(data?.blPlItems),
    [data?.blPlItems],
  );
  const blPlGroups = useMemo(
    () =>
      groupOriginDataItemsByFieldKey(blPlItems).map((group) => ({
        ...group,
        items: sortWorkProgressOriginDataItems(
          group.items,
          sortBy,
          sortDirection,
        ),
      })),
    [blPlItems, sortBy, sortDirection],
  );
  const partItems = useMemo(
    () => asOriginDataComparisonItems(data?.partItems),
    [data?.partItems],
  );
  const partGroups = useMemo(
    () =>
      groupPartOriginDataItems(partItems).map((group) => ({
        ...group,
        items: sortWorkProgressOriginDataItems(
          group.items,
          sortBy,
          sortDirection,
        ),
      })),
    [partItems, sortBy, sortDirection],
  );
  // Part 탭 주 데이터 — 최근 수입 신고 규격1 매칭 (+ 단가·파트마스터 세번)
  const declarationMatchItems = recentDeclarationMatches?.items;
  const declarationMatchGroups = useMemo(
    () =>
      (declarationMatchItems ?? []).map((item, index) => ({
        groupKey: `decl-${item.lineNo ?? index}-${item.materialNo ?? index}`,
        groupLabel: getRecentDeclarationMatchLineLabel(item, index),
        meta: item,
        items: sortWorkProgressOriginDataItems(
          toRecentDeclarationComparisonItems(item),
          sortBy,
          sortDirection,
        ),
      })),
    [declarationMatchItems, sortBy, sortDirection],
  );

  const prevalidationCommonItems = useMemo(
    () =>
      sortWorkProgressOriginDataItems(
        toPrevalidationComparisonItems(declarationPrevalidation?.commonFields),
        sortBy,
        sortDirection,
      ),
    [declarationPrevalidation?.commonFields, sortBy, sortDirection],
  );

  const hasInvDrData = hasInvDrOriginData(data);
  const hasBlPlData = hasBlPlOriginData(data);
  const hasDeclarationMatchData = (declarationMatchItems?.length ?? 0) > 0;
  const hasPartMasterData = partItems.length > 0;
  const hasPartData = hasPartOriginData(data, recentDeclarationMatches);
  const showBlPlGroupLabel = shouldShowOriginDataGroupLabel(blPlGroups);
  const showPartGroupLabel = shouldShowOriginDataGroupLabel(partGroups);

  const handleSortColumn = (columnId: WorkProgressOriginDataSortBy) => {
    const next = getNextWorkProgressOriginDataSort(
      columnId,
      sortBy,
      sortDirection,
    );
    setSortBy(next.sortBy);
    setSortDirection(next.sortDirection);
  };

  const handleTabChange = (tab: CompareOriginDataTab) => {
    setActiveTab(tab);
    setSortBy('');
    setSortDirection('');
  };

  const renderPartMasterValue = (row: WorkProgressOriginDataComparisonItem) => {
    if (row.masterStatus === 'UNREGISTERED') {
      return <div className='badge ver2 orange'>미등록</div>;
    }
    return displayOriginDataValue(row.masterValue, row.fieldKey);
  };

  // 규격1 미매칭은 배지, 그 외는 신고서 값
  const renderDeclarationRightValue = (
    row: WorkProgressOriginDataComparisonItem,
  ) => {
    if (row.fieldKey === 'spec1_match' && row.matched === false) {
      return <div className='badge ver2 orange'>미매칭</div>;
    }
    return displayOriginDataValue(row.masterValue, row.fieldKey);
  };

  if (!isLoading && visibleTabs.length === 0) {
    return (
      <section className='contents_sec'>
        <div className='contents_header'>
          <p className='c_header_title'>원본 데이터 비교</p>
        </div>
        <div className='contents_sec_main'>
          <p className='f-14px t-555'>데이터 자료가 없습니다.</p>
        </div>
      </section>
    );
  }

  return (
    <section className='contents_sec'>
      <div className='contents_header'>
        <p className='c_header_title'>원본 데이터 비교</p>
      </div>
      <div className='contents_sec_main plr-0px pt-15px'>
        <div className='menu_tab_btn_wrap mb-20px'>
          {visibleTabs.map((tab) => (
            <button
              key={tab.id}
              type='button'
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => handleTabChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className='plr-20px'>
          {activeTab === 'INV_DR' && (
            <>
              {!isLoading && !hasInvDrData && (
                <p className='f-14px t-555'>데이터 자료가 없습니다.</p>
              )}
              {(isLoading || invDrHeaderItems.length > 0) && (
                <InvDrComparisonTable
                  items={invDrHeaderItems}
                  isLoading={isLoading}
                  rowKeyPrefix='inv-dr-header'
                  sortBy={sortBy}
                  sortDirection={sortDirection}
                  onSort={handleSortColumn}
                />
              )}
              {invDrMaterialLines.map((line, lineIndex) => {
                const lineItems = sortWorkProgressOriginDataItems(
                  asOriginDataComparisonItems(line.items),
                  sortBy,
                  sortDirection,
                );
                if (!isLoading && lineItems.length === 0) {
                  return null;
                }
                return (
                  <div key={`inv-dr-material-${lineIndex}`} className='mt-20px'>
                    <p className='f-500 f-14px mb-10px'>
                      {getMaterialLineLabel(line, lineIndex)}
                    </p>
                    <InvDrComparisonTable
                      items={lineItems}
                      isLoading={isLoading}
                      rowKeyPrefix={`inv-dr-line-${lineIndex}`}
                      sortBy={sortBy}
                      sortDirection={sortDirection}
                      onSort={handleSortColumn}
                    />
                  </div>
                );
              })}
            </>
          )}

          {activeTab === 'BL_PL' && (
            <>
              {!isLoading && !hasBlPlData && (
                <p className='f-14px t-555'>데이터 자료가 없습니다.</p>
              )}
              {(isLoading || hasBlPlData) &&
                (blPlGroups.length > 0 ? (
                  blPlGroups.map((group, groupIndex) => (
                    <div
                      key={group.groupKey}
                      className={groupIndex > 0 ? 'mt-20px' : undefined}
                    >
                      {showBlPlGroupLabel && (
                        <p className='f-500 f-14px mb-10px'>
                          {group.groupLabel}
                        </p>
                      )}
                      <BlPlComparisonTable
                        items={group.items}
                        isLoading={isLoading}
                        rowKeyPrefix={`bl-pl-${group.groupKey}`}
                        sortBy={sortBy}
                        sortDirection={sortDirection}
                        onSort={handleSortColumn}
                      />
                    </div>
                  ))
                ) : (
                  <BlPlComparisonTable
                    items={[]}
                    isLoading={isLoading}
                    rowKeyPrefix='bl-pl-empty'
                    sortBy={sortBy}
                    sortDirection={sortDirection}
                    onSort={handleSortColumn}
                  />
                ))}
            </>
          )}

          {activeTab === 'INV_INTERNAL' && (
            <>
              {!isLoading && !data?.invInternalSummary && (
                <p className='f-14px t-555'>데이터 자료가 없습니다.</p>
              )}
              {data?.invInternalSummary && (
                <article
                  className={`card line ${data.invInternalSummary.matched ? 'green' : 'red'}`}
                >
                  <div className='card_title mb-9px'>
                    {data.invInternalSummary.title ??
                      '각 라인 금액 합 = Invoice Total'}
                  </div>
                  <p className='f-14px t-555 pl-28px'>
                    {formatInvInternalDetailText(
                      data.invInternalSummary.detailText,
                    )}
                  </p>
                </article>
              )}
            </>
          )}

          {activeTab === 'PART' && (
            <>
              {!isLoading && !hasPartData && (
                <p className='f-14px t-555'>데이터 자료가 없습니다.</p>
              )}

              {(isLoading || hasDeclarationMatchData) && (
                <>
                  {recentDeclarationMatches && (
                    <article
                      className={`card line mb-20px ${
                        (recentDeclarationMatches.invoiceMaterialCount ?? 0) >
                          0 &&
                        (recentDeclarationMatches.matchedCount ?? 0) ===
                          (recentDeclarationMatches.invoiceMaterialCount ?? 0)
                          ? 'green'
                          : 'red'
                      }`}
                    >
                      <div className='card_title mb-9px'>
                        최근 수입 신고 판단 기준
                      </div>
                      <p className='f-14px t-555 pl-28px'>
                        기간{' '}
                        {formatRecentDeclarationMatchPeriod(
                          recentDeclarationMatches.fromDate,
                          recentDeclarationMatches.toDate,
                        )}
                        {' · '}
                        매칭{' '}
                        {formatNumberComma(
                          recentDeclarationMatches.matchedCount ?? 0,
                        )}
                        /
                        {formatNumberComma(
                          recentDeclarationMatches.invoiceMaterialCount ?? 0,
                        )}
                        건
                      </p>
                    </article>
                  )}

                  {declarationMatchGroups.length > 0
                    ? declarationMatchGroups.map((group, groupIndex) => (
                        <div
                          key={group.groupKey}
                          className={groupIndex > 0 ? 'mt-20px' : undefined}
                        >
                          <div className='flex_row_center g-8px mb-10px'>
                            <p className='f-500 f-14px'>{group.groupLabel}</p>
                            {group.meta.declarationNo?.trim() && (
                              <span className='f-12px t-grey2'>
                                신고번호 {group.meta.declarationNo}
                              </span>
                            )}
                          </div>
                          <PartComparisonTable
                            items={group.items}
                            isLoading={isLoading}
                            rowKeyPrefix={`decl-${group.groupKey}`}
                            sortBy={sortBy}
                            sortDirection={sortDirection}
                            onSort={handleSortColumn}
                            leftValueLabel='기준값'
                            rightValueLabel='수입 신고서'
                            renderRightValue={renderDeclarationRightValue}
                          />
                        </div>
                      ))
                    : isLoading && (
                        <PartComparisonTable
                          items={[]}
                          isLoading={isLoading}
                          rowKeyPrefix='decl-empty'
                          sortBy={sortBy}
                          sortDirection={sortDirection}
                          onSort={handleSortColumn}
                          leftValueLabel='기준값'
                          rightValueLabel='수입 신고서'
                          renderRightValue={renderDeclarationRightValue}
                        />
                      )}
                </>
              )}

              {/* partItems — 서버가 내려줄 때만 (현재는 빈 배열) */}
              {hasPartMasterData &&
                (partGroups.length > 0
                  ? partGroups.map((group, groupIndex) => (
                      <div
                        key={group.groupKey}
                        className={
                          hasDeclarationMatchData || groupIndex > 0
                            ? 'mt-20px'
                            : undefined
                        }
                      >
                        {showPartGroupLabel && (
                          <p className='f-500 f-14px mb-10px'>
                            {group.groupLabel}
                          </p>
                        )}
                        <PartComparisonTable
                          items={group.items}
                          isLoading={isLoading}
                          rowKeyPrefix={`part-${group.groupKey}`}
                          sortBy={sortBy}
                          sortDirection={sortDirection}
                          onSort={handleSortColumn}
                          leftValueLabel='현재 데이터'
                          rightValueLabel='Master 데이터'
                          renderRightValue={renderPartMasterValue}
                        />
                      </div>
                    ))
                  : null)}
            </>
          )}

          {activeTab === 'PREVALIDATION' && declarationPrevalidation && (
            <>
              <article
                className={`card line mb-20px ${
                  declarationPrevalidation.fullyMatched ? 'green' : 'red'
                }`}
              >
                <div className='card_title mb-9px'>신고서 사전검증</div>
                <p className='f-14px t-555 pl-28px'>
                  신고번호 {declarationPrevalidation.declarationNo ?? '-'}
                  {' · '}
                  Invoice {declarationPrevalidation.invoiceNo ?? '-'}
                  {' · '}
                  검증일{' '}
                  {formatDisplayDateTime(declarationPrevalidation.createdAt)}
                  {' · '}
                  {declarationPrevalidation.fullyMatched
                    ? '전체 일치'
                    : '불일치 있음'}
                </p>
              </article>

              {(isLoading || prevalidationCommonItems.length > 0) && (
                <div className='mb-20px'>
                  <p className='f-500 f-14px mb-10px'>공통사항</p>
                  <InvDrComparisonTable
                    items={prevalidationCommonItems}
                    isLoading={isLoading}
                    rowKeyPrefix='prevalid-common'
                    sortBy={sortBy}
                    sortDirection={sortDirection}
                    onSort={handleSortColumn}
                    leftValueLabel='기준값 (DR/PM/고정)'
                    rightValueLabel='신고서'
                  />
                </div>
              )}

              {(declarationPrevalidation.lines ?? []).map((line, lineIndex) => {
                const lineFields = sortWorkProgressOriginDataItems(
                  toPrevalidationComparisonItems(line.fields),
                  sortBy,
                  sortDirection,
                );
                const rows = line.rows ?? [];
                if (
                  !isLoading &&
                  lineFields.length === 0 &&
                  rows.length === 0
                ) {
                  return null;
                }

                return (
                  <div
                    key={`prevalid-line-${line.lineNo ?? lineIndex}`}
                    className='mt-20px'
                  >
                    <p className='f-500 f-14px mb-10px'>
                      {getPrevalidationLineLabel(line, lineIndex)}
                    </p>
                    {lineFields.length > 0 && (
                      <InvDrComparisonTable
                        items={lineFields}
                        isLoading={isLoading}
                        rowKeyPrefix={`prevalid-line-${lineIndex}`}
                        sortBy={sortBy}
                        sortDirection={sortDirection}
                        onSort={handleSortColumn}
                        leftValueLabel='기준값 (DR/PM/고정)'
                        rightValueLabel='신고서'
                      />
                    )}
                    {rows.map((row, rowIndex) => {
                      const rowFields = sortWorkProgressOriginDataItems(
                        toPrevalidationComparisonItems(row.fields),
                        sortBy,
                        sortDirection,
                      );
                      if (!isLoading && rowFields.length === 0) {
                        return null;
                      }
                      return (
                        <div
                          key={`prevalid-row-${row.rowNo ?? rowIndex}`}
                          className='mt-20px'
                        >
                          <p className='f-500 f-14px mb-10px'>
                            {getPrevalidationRowLabel(row.rowNo, rowIndex)}
                          </p>
                          <InvDrComparisonTable
                            items={rowFields}
                            isLoading={isLoading}
                            rowKeyPrefix={`prevalid-row-${lineIndex}-${rowIndex}`}
                            sortBy={sortBy}
                            sortDirection={sortDirection}
                            onSort={handleSortColumn}
                            leftValueLabel='기준값 (DR/PM/고정)'
                            rightValueLabel='신고서'
                          />
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default CompareOriginData;
