import { useEffect, useState } from 'react';

type RowBadge = 'auto'; // 필요시 'required' | 'new' 등으로 확장

type Row = {
  id: string;
  label: string;
  y2024: string;
  y2025: string;
  y2026: string;
  /** 숫자 색상 강조 (css는 직접 지정) */
  valueColor?: 'navy' | 'blue' | 'red' | 'green' | 'orange';
  /** true 면 펼쳤을 때만 노출, 미지정이면 항상 노출 (대표행) */
  hidden?: boolean;
  /** 라벨 옆에 붙는 뱃지 (예: '자동계산') */
  badge?: RowBadge;
};

type Group = {
  id: string;
  label: string;
  rows: Row[];
};

type LinkBsListTableProps = {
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
// 재무상태표 DATA
// ========================================================================
const DATA: Group[] = [
  // --------------------------------------------------------------
  // 유동자산
  // --------------------------------------------------------------
  {
    id: 'current-assets',
    label: '유동자산',
    rows: [
      {
        id: 'ca-1',
        label: '현금 및 현금성 자산',
        y2024: '-',
        y2025: '-',
        y2026: '58,944,820',
        hidden: true,
      },
      {
        id: 'ca-2',
        label: '단기금융상품',
        y2024: '-',
        y2025: '-',
        y2026: '72,290,300',
        hidden: true,
      },
      {
        id: 'ca-3',
        label: '매출채권',
        y2024: '-',
        y2025: '-',
        y2026: '39,284,100',
        hidden: true,
      },
      {
        id: 'ca-4',
        label: '재고자산',
        y2024: '-',
        y2025: '-',
        y2026: '52,450,200',
        hidden: true,
      },
      {
        id: 'ca-5',
        label: '기타 유동자산',
        y2024: '-',
        y2025: '-',
        y2026: '18,300,800',
        hidden: true,
      },
      {
        id: 'ca-other',
        label: '기타 유동자산',
        y2024: '218,342,000',
        y2025: '228,340,200',
        y2026: '0',
        valueColor: 'orange',
        badge: 'auto',
        hidden: true,
      },
      {
        id: 'ca-total',
        label: '유동자산 합계',
        y2024: '218,342,000',
        y2025: '228,340,200',
        y2026: '241,270,820',
      },
    ],
  },

  // --------------------------------------------------------------
  // 비유동자산
  // --------------------------------------------------------------
  {
    id: 'non-current-assets',
    label: '비유동자산',
    rows: [
      {
        id: 'nca-1',
        label: '유형자산',
        y2024: '-',
        y2025: '-',
        y2026: '18,290,300',
        hidden: true,
      },
      {
        id: 'nca-2',
        label: '무형자산',
        y2024: '-',
        y2025: '-',
        y2026: '9,120,400',
        hidden: true,
      },
      {
        id: 'nca-3',
        label: '장기금융상품',
        y2024: '-',
        y2025: '-',
        y2026: '21,840,200',
        hidden: true,
      },
      {
        id: 'nca-4',
        label: '기타 비유동자산',
        y2024: '-',
        y2025: '-',
        y2026: '9,120,400',
        hidden: true,
      },
      {
        id: 'nca-other',
        label: '기타 비유동자산',
        y2024: '207,691,660',
        y2025: '220,084,425',
        y2026: '0',
        valueColor: 'orange',
        badge: 'auto',
        hidden: true,
      },
      {
        id: 'nca-total',
        label: '비유동자산 합계',
        y2024: '207,691,660',
        y2025: '220,084,425',
        y2026: '207,153,805',
      },
    ],
  },

  // --------------------------------------------------------------
  // 자산 총계 (hidden 없음, 대표행 1개)
  // --------------------------------------------------------------
  {
    id: 'total-assets',
    label: '자산 총계',
    rows: [
      {
        id: 'ta-1',
        label: '자산 총계',
        y2024: '426,033,660',
        y2025: '448,424,625',
        y2026: '448,424,625',
        valueColor: 'navy',
      },
    ],
  },

  // --------------------------------------------------------------
  // 유동부채
  // --------------------------------------------------------------
  {
    id: 'current-liabilities',
    label: '유동부채',
    rows: [
      {
        id: 'cl-1',
        label: '매입채무',
        y2024: '-',
        y2025: '-',
        y2026: '18,290,300',
        hidden: true,
      },
      {
        id: 'cl-2',
        label: '단기차입금',
        y2024: '-',
        y2025: '-',
        y2026: '9,120,400',
        hidden: true,
      },
      {
        id: 'cl-3',
        label: '기타 유동부채',
        y2024: '-',
        y2025: '-',
        y2026: '21,840,200',
        hidden: true,
      },
      {
        id: 'cl-other',
        label: '기타 유동부채',
        y2024: '-',
        y2025: '-',
        y2026: '0',
        valueColor: 'orange',
        badge: 'auto',
        hidden: true,
      },
      {
        id: 'cl-total',
        label: '유동부채 합계',
        y2024: '-',
        y2025: '-',
        y2026: '49,250,900',
      },
    ],
  },

  // --------------------------------------------------------------
  // 비유동부채
  // --------------------------------------------------------------
  {
    id: 'non-current-liabilities',
    label: '비유동부채',
    rows: [
      {
        id: 'ncl-1',
        label: '장기차입금',
        y2024: '-',
        y2025: '-',
        y2026: '22,100,300',
        hidden: true,
      },
      {
        id: 'ncl-2',
        label: '퇴직급여충당금',
        y2024: '-',
        y2025: '-',
        y2026: '11,204,100',
        hidden: true,
      },
      {
        id: 'ncl-3',
        label: '기타 비유동부채',
        y2024: '-',
        y2025: '-',
        y2026: '9,709,283',
        hidden: true,
      },
      {
        id: 'ncl-other',
        label: '기타 비유동부채',
        y2024: '-',
        y2025: '-',
        y2026: '0',
        valueColor: 'orange',
        badge: 'auto',
        hidden: true,
      },
      {
        id: 'ncl-total',
        label: '비유동부채 합계',
        y2024: '-',
        y2025: '-',
        y2026: '49,250,900',
      },
    ],
  },

  // --------------------------------------------------------------
  // 부채 총계
  // --------------------------------------------------------------
  {
    id: 'total-liabilities',
    label: '부채 총계',
    rows: [
      {
        id: 'tl-1',
        label: '부채 총계',
        y2024: '76,167,920',
        y2025: '92,264,583',
        y2026: '92,264,583',
        valueColor: 'red',
      },
    ],
  },

  // --------------------------------------------------------------
  // 자본
  // --------------------------------------------------------------
  {
    id: 'equity',
    label: '자본',
    rows: [
      {
        id: 'eq-1',
        label: '자본금',
        y2024: '-',
        y2025: '-',
        y2026: '8,975,300',
        hidden: true,
      },
      {
        id: 'eq-2',
        label: '법인세비용',
        y2024: '-',
        y2025: '-',
        y2026: '48,620,400',
        hidden: true,
      },
      {
        id: 'eq-3',
        label: '이익잉여금',
        y2024: '-',
        y2025: '-',
        y2026: '12,613,330',
      },
    ],
  },

  // --------------------------------------------------------------
  // 자본 총계 (+ 부채와 자본 총계)
  // --------------------------------------------------------------
  {
    id: 'total-equity',
    label: '자본 총계',
    rows: [
      {
        id: 'te-1',
        label: '자본 총계',
        y2024: '349,865,740',
        y2025: '356,160,042',
        y2026: '356,160,042',
        valueColor: 'green',
      },
      {
        id: 'te-2',
        label: '부채와 자본 총계',
        y2024: '-',
        y2025: '448,424,625',
        y2026: '448,424,625',
      },
    ],
  },
];

// hidden 자식이 있는 그룹들의 id 목록 (expandAll 판단 기준)
const EXPANDABLE_GROUP_IDS = DATA.filter((g) =>
  g.rows.some((r) => r.hidden),
).map((g) => g.id);

const LinkBsListTable = ({
  expandAll,
  onExpandedChange,
  className,
}: LinkBsListTableProps) => {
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

  const getValueClass = (color?: Row['valueColor']) => {
    if (!color) return '';
    return `text-${color}`;
  };

  const renderDataRow = (row: Row, isHidden = false) => {
    const valueClass = getValueClass(row.valueColor);
    const isColored = !!row.valueColor;
    const labelClass = isColored ? `f-700 ${valueClass}` : 'f-700 f-15px';
    const numClass = isColored ? `f-700 ${valueClass}` : '';

    const barClass = row.valueColor ? `has-bar bar-${row.valueColor}` : '';

    // 시각적 스타일 결정 규칙:
    // - valueColor 가 있으면 (= 강조된 합계성 행) 무조건 pinned 스타일
    //   → hidden: true 로 접힘 대상이더라도 펼쳤을 때는 pinned 로 보여야 함
    //   → 서브 화살표(ㄴ)도 표시하지 않음
    // - 그 외에는 isHidden 플래그에 따라 esg_child / esg_pinned 결정
    const isVisuallyPinned = isColored;
    const baseClass = isVisuallyPinned
      ? 'esg_pinned'
      : isHidden
        ? 'esg_child'
        : 'esg_pinned';

    // sub_arrow 는 "원래 자식 행으로 보여야 하는 경우"에만 표시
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
        <td className={`t-right ${numClass}`}>{row.y2024}</td>
        <td className={`t-right ${numClass}`}>{row.y2025}</td>
        <td className={`t-right cell-current ${numClass}`}>{row.y2026}</td>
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

export default LinkBsListTable;
