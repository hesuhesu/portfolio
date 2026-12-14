import { useEffect, useMemo, useState, useRef } from 'react';
import TotalBtn from '../button/TotalBtn';
import {
  sanitizeStatementAmountInput,
  sumSectionSubtreeForYear,
} from '../../../pages/company-management/financial-information/_utils/statementAmountRollup';

export type EditableStatementNode = {
  id: string;
  label: string;
  amount: string | null;
  children?: EditableStatementNode[] | null;
};

type Row = {
  key: string;
  nodeId: string;
  parentId: string | null;
  label: string;
  amount: string | null;
  depth: number;
  hidden: boolean;
  /** 자식이 없는 말단 행 — 금액 입력은 리프만 */
  isLeaf: boolean;
};

type Group = {
  /** 섹션(회색 헤더) 노드 id — 펼침 토글 기준 */
  id: string;
  headerNodeId: string;
  headerLabel: string;
  rows: Row[];
};

type StatementTableProps = {
  year: number;
  /** 표시 단위(절삭/축약 표기) */
  unit?: 'WON' | 'T' | 'M' | 'B';
  tree?: EditableStatementNode[];
  className?: string;
  expandAll?: boolean;
  onExpandedChange?: (allExpanded: boolean) => void;
  editMode?: boolean;
  onAddRoot?: () => void;
  onAddChild?: (parentNodeId: string) => void;
  onRemoveNode?: (nodeId: string) => void;
  onChangeNode?: (
    nodeId: string,
    patch: { label?: string; amount?: string | null },
  ) => void;
  /** 조회 화면에서 3개년 표시를 위한 값 맵 (nodeId → year → string) */
  viewAmounts?: Record<string, Partial<Record<number, string | null>>>;
  /** 편집 시 3개년 입력값 저장소 */
  editAmounts?: Record<string, Partial<Record<number, string | null>>>;
  onChangeAmount?: (nodeId: string, year: number, value: string) => void;
};

/**
 * 최상위 노드 = 회색 섹션 헤더(금액은 하위 합계).
 * 본문 행은 `root.children`만 트리 순회한다.
 */
const buildGroups = (tree: EditableStatementNode[] | undefined): Group[] => {
  const roots = tree ?? [];
  return roots.map((root) => {
    const rows: Row[] = [];
    const walk = (
      node: EditableStatementNode,
      parentId: string | null,
      depth: number,
    ) => {
      const children = (node.children ?? []) as EditableStatementNode[];
      const isLeaf = children.length === 0;
      rows.push({
        key: node.id,
        nodeId: node.id,
        parentId,
        label: node.label,
        amount: node.amount ?? null,
        depth,
        hidden: depth > 0,
        isLeaf,
      });
      children.forEach((child) => walk(child, node.id, depth + 1));
    };
    (root.children ?? []).forEach((child) => walk(child, root.id, 1));
    return {
      id: root.id,
      headerNodeId: root.id,
      headerLabel: root.label ?? '',
      rows,
    };
  });
};

const StatementTable = ({
  year,
  unit = 'WON',
  tree,
  className,
  expandAll,
  onExpandedChange,
  editMode = false,
  onAddRoot,
  onAddChild,
  onRemoveNode,
  onChangeNode,
  viewAmounts,
  editAmounts,
  onChangeAmount,
}: StatementTableProps) => {
  const y2 = year - 2;
  const y1 = year - 1;
  const y0 = year;

  const formatByUnit = (raw: unknown) => {
    const n = Number(String(raw).replace(/,/g, '').trim());
    if (!Number.isFinite(n)) return String(raw);

    const meta = (() => {
      switch (unit) {
        case 'T':
          return { div: 1_000, suffix: 'T' };
        case 'M':
          return { div: 1_000_000, suffix: 'M' };
        case 'B':
          return { div: 1_000_000_000, suffix: 'B' };
        case 'WON':
        default:
          return { div: 1, suffix: '' };
      }
    })();

    const scaled = n / meta.div;
    const abs = Math.abs(scaled);
    const digits = abs >= 100 ? 0 : abs >= 10 ? 1 : 2;

    const s = scaled.toLocaleString('ko-KR', {
      minimumFractionDigits: 0,
      maximumFractionDigits: digits,
    });

    return `${s}${meta.suffix}`;
  };

  const groups = useMemo(() => buildGroups(tree), [tree]);

  const nodeById = useMemo(() => {
    const m = new Map<string, EditableStatementNode>();
    const walk = (n: EditableStatementNode) => {
      m.set(n.id, n);
      ((n.children ?? []) as EditableStatementNode[]).forEach(walk);
    };
    (tree ?? []).forEach(walk);
    return m;
  }, [tree]);

  const expandableGroupIds = useMemo(
    () => groups.filter((g) => g.rows.some((r) => r.hidden)).map((g) => g.id),
    [groups],
  );

  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  /** `expandAll`은 SubFilter 버튼으로만 바뀌어야 함 — `expandableGroupIds` 참조 변경으로 접히지 않도록 분리 */
  useEffect(() => {
    if (expandAll === undefined) return;
    if (expandAll === false) {
      setExpanded(new Set());
    }
  }, [expandAll]);

  useEffect(() => {
    if (expandAll !== true) return;
    setExpanded(new Set(expandableGroupIds));
  }, [expandAll, expandableGroupIds]);

  const expandableGroupIdsRef = useRef(expandableGroupIds);
  expandableGroupIdsRef.current = expandableGroupIds;

  useEffect(() => {
    if (!onExpandedChange) return;
    const ids = expandableGroupIdsRef.current;
    const allExpanded = ids.length > 0 && ids.every((id) => expanded.has(id));
    onExpandedChange(allExpanded);
  }, [expanded, onExpandedChange]);

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const renderHeaderAmountCells = (
    sectionRoot: EditableStatementNode | undefined,
    isCurrentYearCol: boolean[],
  ) => {
    return [y2, y1, y0].map((targetYear, idx) => {
      const isCurrent = isCurrentYearCol[idx];
      const cellClass = `t-right ${isCurrent ? 'cell-current' : ''}`.trim();

      let displayText: string;
      if (!editMode) {
        if (!sectionRoot || !viewAmounts) {
          displayText = '-';
        } else {
          const t = sumSectionSubtreeForYear(
            sectionRoot,
            viewAmounts,
            targetYear,
          );
          displayText = formatByUnit(t);
        }
      } else {
        if (!sectionRoot) {
          displayText = '-';
        } else {
          const t = sumSectionSubtreeForYear(
            sectionRoot,
            editAmounts ?? {},
            targetYear,
          );
          displayText = formatByUnit(t);
        }
      }

      if (!editMode) {
        return (
          <td key={`hdr-amt-${targetYear}`} className={cellClass}>
            {displayText}
          </td>
        );
      }
      return (
        <td key={`hdr-amt-${targetYear}`} className={cellClass}>
          <input
            type='text'
            className='my_input'
            readOnly
            disabled
            value={displayText === '-' ? '' : displayText}
            style={{ width: '100%', height: '34px' }}
          />
        </td>
      );
    });
  };

  const renderLabel = (row: Row, groupId: string) => {
    const indentPx = row.depth * 14;
    if (!editMode) {
      return (
        <div
          className='flex_row_center g-8px'
          style={{ paddingLeft: indentPx, width: '100%' }}
        >
          {row.depth > 0 && <span className='sub_arrow' />}
          <span className='f-700 f-15px'>{row.label}</span>
        </div>
      );
    }
    return (
      <div
        className='flex_row_center g-8px flex_wrap'
        style={{ paddingLeft: indentPx, width: '100%' }}
      >
        {row.depth > 0 ? <span className='sub_arrow' /> : null}
        <input
          type='text'
          className='my_input'
          value={row.label ?? ''}
          onChange={(e) =>
            onChangeNode?.(row.nodeId, { label: e.target.value })
          }
          style={{ flex: 1, minWidth: '120px', height: '34px' }}
        />
        <TotalBtn
          type='button'
          className='line plr-12px w-fit'
          onClick={(e) => {
            e.stopPropagation();
            onAddChild?.(row.nodeId);
            setExpanded((prev) => {
              const next = new Set(prev);
              next.add(groupId);
              return next;
            });
          }}
          btnText='하위항목 추가'
        />
        {onRemoveNode ? (
          <TotalBtn
            type='button'
            className='line plr-12px w-fit'
            onClick={(e) => {
              e.stopPropagation();
              onRemoveNode(row.nodeId);
            }}
            btnText='삭제'
          />
        ) : null}
      </div>
    );
  };

  const renderAmountCell = (
    row: Row,
    targetYear: number,
    isCurrent = false,
  ) => {
    const cellClass = `t-right ${isCurrent ? 'cell-current' : ''}`.trim();
    if (!editMode) {
      const raw =
        viewAmounts?.[row.nodeId]?.[targetYear] ??
        (isCurrent ? row.amount : null);
      if (raw === null || raw === undefined || String(raw).trim() === '') {
        return <td className={cellClass}>-</td>;
      }
      return <td className={cellClass}>{formatByUnit(raw)}</td>;
    }

    const v = editAmounts?.[row.nodeId]?.[targetYear] ?? '';
    if (!row.isLeaf) {
      const subtreeRoot = nodeById.get(row.nodeId);
      const subtotal = subtreeRoot
        ? sumSectionSubtreeForYear(subtreeRoot, editAmounts ?? {}, targetYear)
        : 0;
      const display = subtotal === 0 ? '-' : formatByUnit(subtotal);
      return (
        <td className={cellClass}>
          <span className='f-15px'>{display}</span>
        </td>
      );
    }
    return (
      <td className={cellClass}>
        <input
          type='text'
          className='my_input'
          autoComplete='off'
          value={v ?? ''}
          onChange={(e) =>
            onChangeAmount?.(
              row.nodeId,
              targetYear,
              sanitizeStatementAmountInput(e.target.value),
            )
          }
          style={{ width: '100%', height: '34px' }}
        />
      </td>
    );
  };

  return (
    <div className={`table_wrap table_border maxh-none ${className ?? ''}`}>
      <table className='my_table esg_table income_table minw-750px'>
        <colgroup>
          <col />
          <col style={{ width: '160px' }} />
          <col style={{ width: '160px' }} />
          <col className='col-current' style={{ width: '160px' }} />
        </colgroup>

        <thead>
          <tr>
            <th>항목</th>
            <th>{y2}년</th>
            <th>{y1}년</th>
            <th className='th-current'>{y0}년</th>
          </tr>
        </thead>

        {groups.map((group) => {
          const sectionRoot = (tree ?? []).find((r) => r.id === group.id);
          const isOpen = expanded.has(group.id);
          const hiddenCount = group.rows.filter((r) => r.hidden).length;

          let statusNode: React.ReactNode = null;
          if (hiddenCount > 0) {
            statusNode = isOpen ? (
              <>
                (세부 <span className='f-700 f-12 t-grey'>{hiddenCount}</span>개
                표시 중)
              </>
            ) : (
              <>
                (<span className='f-700 f-12 t-grey'>{hiddenCount}</span>개 항목
                접힘)
              </>
            );
          }

          return (
            <tbody className='esg_group' key={group.id}>
              <tr
                className={`esg_group_header ${
                  hiddenCount > 0 ? 'pointer' : ''
                } ${isOpen ? 'is-open' : ''}`}
                onClick={(e) => {
                  const tag = (e.target as HTMLElement).tagName;
                  if (
                    tag === 'INPUT' ||
                    tag === 'BUTTON' ||
                    (e.target as HTMLElement).closest('button')
                  ) {
                    return;
                  }
                  if (hiddenCount > 0) toggle(group.id);
                }}
                aria-expanded={hiddenCount > 0 ? isOpen : undefined}
              >
                <td className='t-left'>
                  <div className='flex_row_center g-8px flex_wrap'>
                    <span
                      className={`caret ${isOpen ? 'is-open' : ''} ${
                        hiddenCount === 0 ? 'is-hidden' : ''
                      }`}
                      aria-hidden
                    />
                    {!editMode ? (
                      <span className='group_label'>{group.headerLabel}</span>
                    ) : (
                      <input
                        type='text'
                        className='my_input'
                        value={group.headerLabel ?? ''}
                        onChange={(e) =>
                          onChangeNode?.(group.headerNodeId, {
                            label: e.target.value,
                          })
                        }
                        onClick={(e) => e.stopPropagation()}
                        style={{ flex: 1, minWidth: '120px', height: '34px' }}
                      />
                    )}
                    {editMode && (
                      <>
                        <TotalBtn
                          type='button'
                          className='line plr-12px w-fit'
                          onClick={(e) => {
                            e.stopPropagation();
                            onAddChild?.(group.headerNodeId);
                            setExpanded((prev) => {
                              const next = new Set(prev);
                              next.add(group.id);
                              return next;
                            });
                          }}
                          btnText='항목 추가'
                        />
                        {onRemoveNode ? (
                          <TotalBtn
                            type='button'
                            className='line plr-12px w-fit'
                            onClick={(e) => {
                              e.stopPropagation();
                              onRemoveNode(group.headerNodeId);
                            }}
                            btnText='삭제'
                          />
                        ) : null}
                      </>
                    )}
                    {statusNode && (
                      <span className='group_count'>{statusNode}</span>
                    )}
                  </div>
                </td>
                {renderHeaderAmountCells(sectionRoot, [false, false, true])}
              </tr>

              {group.rows.map((row) => {
                if (row.hidden && !isOpen) return null;
                const baseClass = row.depth === 1 ? 'esg_pinned' : 'esg_child';

                return (
                  <tr className={baseClass} key={row.key}>
                    <td className='t-left'>{renderLabel(row, group.id)}</td>
                    {renderAmountCell(row, y2)}
                    {renderAmountCell(row, y1)}
                    {renderAmountCell(row, y0, true)}
                  </tr>
                );
              })}
            </tbody>
          );
        })}

        {editMode && (
          <tfoot>
            <tr>
              <th colSpan={4} className='pointer col_add' onClick={onAddRoot}>
                + 행 추가
              </th>
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
};

export default StatementTable;
