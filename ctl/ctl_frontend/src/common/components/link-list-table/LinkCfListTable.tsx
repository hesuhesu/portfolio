import { useEffect, useState } from 'react';

type RowBadge = 'auto'; // 필요시 'required' | 'new' 등으로 확장

/**
 * 셀 값 표현:
 * - string 하나만 필요할 땐 그냥 문자열
 * - 앞에 ▼/▲ 화살표가 필요한 경우에만 객체로 확장
 */
type Cell = string | { value: string; trend?: 'up' | 'down' };

type Row = {
  id: string;
  label: string;
  y2024: Cell;
  y2025: Cell;
  y2026: Cell;
  /** 숫자 색상 강조 (css는 직접 지정) */
  valueColor?: 'navy' | 'blue' | 'red' | 'green' | 'orange';
  /** true 면 펼쳤을 때만 노출, 미지정이면 항상 노출 (대표행) */
  hidden?: boolean;
  /** 라벨 옆에 붙는 뱃지 (예: '자동계산') */
  badge?: RowBadge;
  /** true 면 라벨/값을 bold 처리 (valueColor 없이 강조만 주고 싶을 때) */
  emphasize?: boolean;
};

type Group = {
  id: string;
  label: string;
  rows: Row[];
};

type LinkCfListTableProps = {
  expandAll?: boolean;
  onExpandedChange?: (allExpanded: boolean) => void;
  className?: string;
};

// ========================================================================
// 뱃지 라벨 매핑
// ========================================================================
const BADGE_LABEL: Record<RowBadge, string> = {
  auto: '자동계산',
};

// ========================================================================
// 현금흐름표 DATA
// ========================================================================
const DATA: Group[] = [
  // --------------------------------------------------------------
  // 영업활동
  // --------------------------------------------------------------
  {
    id: 'operating',
    label: '영업활동',
    rows: [
      {
        id: 'op-1',
        label: '당기순이익',
        y2024: '-',
        y2025: '-',
        y2026: '15,487,126',
        hidden: true,
      },
      {
        id: 'op-2',
        label: '감가상각비',
        y2024: '-',
        y2025: '-',
        y2026: '32,940,100',
        hidden: true,
      },
      {
        id: 'op-3',
        label: '운전자본 변동',
        y2024: '-',
        y2025: '-',
        y2026: { value: '8,290,400', trend: 'down' },
        hidden: true,
      },
      {
        id: 'op-other',
        label: '기타 영업활동 현금흐름',
        y2024: '63,842,100',
        y2025: '52,940,100',
        y2026: '4,783,304',
        valueColor: 'orange',
        badge: 'auto',
        hidden: true,
      },
      {
        id: 'op-total',
        label: '영업활동 현금흐름',
        y2024: '63,842,100',
        y2025: '52,940,100',
        y2026: '44,920,130',
        valueColor: 'blue',
      },
    ],
  },

  // --------------------------------------------------------------
  // 투자활동
  // --------------------------------------------------------------
  {
    id: 'investing',
    label: '투자활동',
    rows: [
      {
        id: 'inv-1',
        label: '유형자산 취득',
        y2024: '-',
        y2025: '-',
        y2026: { value: '50,290,800', trend: 'down' },
        hidden: true,
      },
      {
        id: 'inv-2',
        label: '금융상품 증감',
        y2024: '-',
        y2025: '-',
        y2026: { value: '12,840,200', trend: 'down' },
        hidden: true,
      },
      {
        id: 'inv-3',
        label: '기타 투자',
        y2024: '-',
        y2025: '-',
        y2026: '3,104,200',
        hidden: true,
      },
      {
        id: 'inv-other',
        label: '기타 영업활동 현금흐름',
        y2024: { value: '58,920,400', trend: 'down' },
        y2025: { value: '57,820,400', trend: 'down' },
        y2026: '0',
        valueColor: 'orange',
        badge: 'auto',
        hidden: true,
      },
      {
        id: 'inv-total',
        label: '투자활동 현금흐름',
        y2024: { value: '58,920,400', trend: 'down' },
        y2025: { value: '57,820,400', trend: 'down' },
        y2026: { value: '60,026,800', trend: 'down' },
        valueColor: 'red',
      },
    ],
  },

  // --------------------------------------------------------------
  // 재무활동
  // --------------------------------------------------------------
  {
    id: 'financing',
    label: '재무활동',
    rows: [
      {
        id: 'fin-1',
        label: '차입금 증감',
        y2024: '-',
        y2025: '-',
        y2026: '5,820,400',
        hidden: true,
      },
      {
        id: 'fin-2',
        label: '배당금 지급',
        y2024: '-',
        y2025: '-',
        y2026: { value: '9,840,200', trend: 'down' },
        hidden: true,
      },
      {
        id: 'fin-3',
        label: '자사주 취득',
        y2024: '-',
        y2025: '-',
        y2026: { value: '4,120,300', trend: 'down' },
        hidden: true,
      },
      {
        id: 'fin-other',
        label: '기타 영업활동 현금흐름',
        y2024: { value: '14,240,300', trend: 'down' },
        y2025: { value: '11,240,300', trend: 'down' },
        y2026: '0',
        valueColor: 'orange',
        badge: 'auto',
        hidden: true,
      },
      {
        id: 'fin-total',
        label: '재무활동 현금흐름',
        y2024: { value: '14,240,300', trend: 'down' },
        y2025: { value: '11,240,300', trend: 'down' },
        y2026: { value: '8,140,100', trend: 'down' },
        valueColor: 'orange',
      },
    ],
  },

  // --------------------------------------------------------------
  // 현금 변동
  // --------------------------------------------------------------
  {
    id: 'cash-change',
    label: '현금 변동',
    rows: [
      {
        id: 'cc-1',
        label: '기초 현금',
        y2024: '-',
        y2025: '-',
        y2026: '63,024,820',
        hidden: true,
      },
      {
        id: 'cc-net',
        label: '현금 순증감',
        y2024: '-',
        y2025: '-',
        y2026: { value: '23,246,770', trend: 'down' },
        emphasize: true,
      },
      {
        id: 'cc-end',
        label: '기말 현금',
        y2024: '72,540,820',
        y2025: '63,024,820',
        y2026: '58,944,820',
        valueColor: 'green',
      },
    ],
  },
];

// hidden 자식이 있는 그룹들의 id 목록 (expandAll 판단 기준)
const EXPANDABLE_GROUP_IDS = DATA.filter((g) =>
  g.rows.some((r) => r.hidden),
).map((g) => g.id);

// ========================================================================
// Cell 유틸 — 문자열이든 객체든 value/trend 추출
// ========================================================================
const getCellValue = (cell: Cell): string =>
  typeof cell === 'string' ? cell : cell.value;

const getCellTrend = (cell: Cell): 'up' | 'down' | undefined =>
  typeof cell === 'string' ? undefined : cell.trend;

const LinkCfListTable = ({
  expandAll,
  onExpandedChange,
  className,
}: LinkCfListTableProps) => {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (expandAll === undefined) return;

    if (expandAll) {
      setExpanded(new Set(EXPANDABLE_GROUP_IDS));
    } else {
      setExpanded(new Set());
    }
  }, [expandAll]);

  useEffect(() => {
    if (!onExpandedChange) return;

    const allExpanded =
      EXPANDABLE_GROUP_IDS.length > 0 &&
      EXPANDABLE_GROUP_IDS.every((id) => expanded.has(id));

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

  const getValueClass = (color?: Row['valueColor']) => {
    if (!color) return '';
    return `text-${color}`;
  };

  // 셀 하나 렌더링 — 화살표 + 값
  const renderCell = (cell: Cell, numClass: string, extraClass = '') => {
    const value = getCellValue(cell);
    const trend = getCellTrend(cell);
    return (
      <td className={`t-right ${extraClass} ${numClass}`.trim()}>
        {trend && <span className={`value ${trend}`} />}
        {value}
      </td>
    );
  };

  const renderDataRow = (row: Row, isHidden = false) => {
    const valueClass = getValueClass(row.valueColor);
    const isColored = !!row.valueColor;
    const isEmphasized = !!row.emphasize;

    // emphasize 또는 valueColor 가 있으면 굵게
    const labelClass = isColored
      ? `f-700 ${valueClass}`
      : isEmphasized
        ? 'f-700 f-15px'
        : 'f-700 f-15px';
    const numClass = isColored
      ? `f-700 ${valueClass}`
      : isEmphasized
        ? 'f-700'
        : '';

    const barClass = row.valueColor ? `has-bar bar-${row.valueColor}` : '';

    // valueColor 가 있는 행은 무조건 pinned 시각 스타일
    const isVisuallyPinned = isColored;
    const baseClass = isVisuallyPinned
      ? 'esg_pinned'
      : isHidden
        ? 'esg_child'
        : 'esg_pinned';
    const showSubArrow = isHidden && !isVisuallyPinned;

    return (
      <tr className={`${baseClass} ${barClass}`.trim()} key={row.id}>
        <td className='t-left'>
          {showSubArrow && <span className='sub_arrow' />}
          <span className={labelClass}>{row.label}</span>
          {row.badge && (
            <span className={`row_badge badge-${row.badge}`}>
              {BADGE_LABEL[row.badge]}
            </span>
          )}
        </td>
        {renderCell(row.y2024, numClass)}
        {renderCell(row.y2025, numClass)}
        {renderCell(row.y2026, numClass, 'cell-current')}
      </tr>
    );
  };

  return (
    <div className={`table_wrap table_border maxh-none ${className ?? ''}`}>
      <table className='my_table esg_table income_table minw-750px'>
        <colgroup>
          <col />
          <col style={{ width: '160px' }} />
          <col style={{ width: '160px' }} />
          {/* 강조 컬럼 (분홍) */}
          <col className='col-current' style={{ width: '160px' }} />
        </colgroup>

        <thead>
          <tr>
            <th>항목</th>
            <th>2024년</th>
            <th>2025년</th>
            <th className='th-current'>2026년</th>
          </tr>
        </thead>

        {DATA.map((group) => {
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
                onClick={() => hiddenCount > 0 && toggle(group.id)}
                aria-expanded={hiddenCount > 0 ? isOpen : undefined}
              >
                <td className='t-left' colSpan={4}>
                  <span
                    className={`caret ${isOpen ? 'is-open' : ''} ${
                      hiddenCount === 0 ? 'is-hidden' : ''
                    }`}
                    aria-hidden
                  />
                  <span className='group_label'>{group.label}</span>
                  {statusNode && (
                    <span className='group_count'>{statusNode}</span>
                  )}
                </td>
              </tr>

              {group.rows.map((row) => {
                if (row.hidden && !isOpen) return null;
                return renderDataRow(row, !!row.hidden);
              })}
            </tbody>
          );
        })}
      </table>
    </div>
  );
};

export default LinkCfListTable;
