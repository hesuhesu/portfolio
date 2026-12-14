import { useEffect, useState } from 'react';

type Row = {
  id: string;
  label: string;
  y2024: string;
  y2025: string;
  y2026: string;
  /** 숫자 색상 강조 (영업이익: blue, 당기순이익: green) */
  valueColor?: 'blue' | 'green';
  /** true 면 펼쳤을 때만 노출, false/미지정이면 항상 노출 (대표행) */
  hidden?: boolean;
};

type Group = {
  id: string;
  label: string;
  /** 원본 순서대로의 모든 행. hidden: true 인 항목만 접힘 대상. */
  rows: Row[];
};

type LinkIsListTableProps = {
  /**
   * 외부에서 전체 펼치기/접기를 제어하는 prop.
   * true  → 모든 그룹 펼침
   * false → 모든 그룹 접힘
   * undefined → 외부 제어 없음 (내부 상태로만 동작)
   */
  expandAll?: boolean;
  onExpandedChange?: (allExpanded: boolean) => void;
  className?: string;
};

const DATA: Group[] = [
  {
    id: 'revenue',
    label: '매출',
    rows: [
      {
        id: 'revenue-1',
        label: '매출액',
        y2024: '279,604,670',
        y2025: '302,231,360',
        y2026: '258,935,482',
      },
      {
        id: 'revenue-2',
        label: '매출원가',
        y2024: '168,240,100',
        y2025: '213,290,100',
        y2026: '191,028,210',
        hidden: true,
      },
      {
        id: 'revenue-3',
        label: '매출액 총이익',
        y2024: '279,604,670',
        y2025: '302,231,360',
        y2026: '258,935,482',
      },
    ],
  },
  {
    id: 'operating',
    label: '영업손익',
    rows: [
      {
        id: 'operating-1',
        label: '영업이익',
        y2024: '43,376,630',
        y2025: '6,567,530',
        y2026: '6,567,530',
        valueColor: 'blue',
      },
      {
        id: 'operating-hidden-1',
        label: '영업이익률',
        y2024: '15.5%',
        y2025: '2.2%',
        y2026: '2.5%',
        hidden: true,
      },
    ],
  },
  {
    id: 'non-operating',
    label: '영업외손익',
    rows: [
      // 대표 행 없음 — 전부 hidden
      {
        id: 'non-op-1',
        label: '금융수익',
        y2024: '-',
        y2025: '-',
        y2026: '8,942,100',
        hidden: true,
      },
      {
        id: 'non-op-2',
        label: '금융비용',
        y2024: '-',
        y2025: '-',
        y2026: '3,210,400',
        hidden: true,
      },
      {
        id: 'non-op-3',
        label: '기타영업외 수익',
        y2024: '-',
        y2025: '-',
        y2026: '1,204,300',
        hidden: true,
      },
      {
        id: 'non-op-4',
        label: '기타영업외 비용',
        y2024: '-',
        y2025: '-',
        y2026: '890,200',
        hidden: true,
      },
    ],
  },
  {
    id: 'pretax',
    label: '법인세 비용 차감 전 순이익',
    rows: [
      {
        id: 'pretax-1',
        label: '법인세 비용 차감 전 순이익',
        y2024: '-',
        y2025: '19,420,100',
        y2026: '12,613,330',
        hidden: true,
      },
    ],
  },
  {
    id: 'net-income',
    label: '당기순이익',
    rows: [
      {
        id: 'net-1',
        label: '법인세비용',
        y2024: '-',
        y2025: '3,932,974',
        y2026: '1,126,204',
        hidden: true,
      },
      {
        id: 'net-2',
        label: '당기순이익',
        y2024: '55,644,820',
        y2025: '15,487,126',
        y2026: '15,487,126',
        valueColor: 'green',
      },
      {
        id: 'net-3',
        label: '지배주주지분 순이익',
        y2024: '-',
        y2025: '-',
        y2026: '14,872,000',
        hidden: true,
      },
      {
        id: 'net-4',
        label: '비지배주주지분 순이익',
        y2024: '-',
        y2025: '-',
        y2026: '615,126',
        hidden: true,
      },
    ],
  },
];

// hidden 자식이 있는 그룹들의 id 목록 (expandAll 판단 기준)
const EXPANDABLE_GROUP_IDS = DATA.filter((g) =>
  g.rows.some((r) => r.hidden),
).map((g) => g.id);

const LinkIsListTable = ({
  expandAll,
  onExpandedChange,
  className,
}: LinkIsListTableProps) => {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  // 외부 expandAll prop 변화 → 내부 상태 동기화
  useEffect(() => {
    if (expandAll === undefined) return;

    if (expandAll) {
      setExpanded(new Set(EXPANDABLE_GROUP_IDS));
    } else {
      setExpanded(new Set());
    }
  }, [expandAll]);

  // 내부 expanded 상태가 변할 때마다 부모에게 "전체 펼침 여부" 통지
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

  const getValueClass = (color?: 'blue' | 'green') => {
    if (color === 'blue') return 'text-blue';
    if (color === 'green') return 'text-green';
    return '';
  };

  const renderDataRow = (row: Row, isHidden = false) => {
    const valueClass = getValueClass(row.valueColor);
    const isColored = !!row.valueColor;
    const labelClass = isColored ? `f-700 ${valueClass}` : 'f-700 f-15px';
    const numClass = isColored ? `f-700 ${valueClass}` : '';

    // 컬러가 지정된 행은 왼쪽에 세로 bar 표시
    // bar-blue / bar-green variant 클래스 부여
    const barClass = row.valueColor ? `has-bar bar-${row.valueColor}` : '';
    // hidden 행(펼쳐야 보이는 세부 항목)은 esg_child, 아니면 esg_pinned
    const baseClass = isHidden ? 'esg_child' : 'esg_pinned';

    return (
      <tr className={`${baseClass} ${barClass}`.trim()} key={row.id}>
        <td className='t-left'>
          {isHidden && <span className='sub_arrow' />}
          <span className={labelClass}>{row.label}</span>
        </td>
        <td className={`t-right ${numClass}`}>{row.y2024}</td>
        <td className={`t-right ${numClass}`}>{row.y2025}</td>
        <td className={`t-right cell-current ${numClass}`}>{row.y2026}</td>
      </tr>
    );
  };

  return (
    <div className={`table_wrap table_border maxh-none ${className}`}>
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

          // 헤더에 표시할 상태 텍스트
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

export default LinkIsListTable;
