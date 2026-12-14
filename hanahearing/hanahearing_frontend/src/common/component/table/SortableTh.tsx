import React from 'react';
import type { ListSortDir } from '../../utils/listSort';

type Props = {
  label: React.ReactNode;
  /** API·클라이언트 정렬 키 (화이트리스트와 동일) */
  sortKey: string;
  activeSortBy?: string | null;
  activeSortDir?: ListSortDir | null;
  onSort: (sortKey: string) => void;
  className?: string;
  rowSpan?: number;
  colSpan?: number;
  /** false면 일반 th (정렬 불가 컬럼) */
  sortable?: boolean;
  /** title/aria용 평문 (label이 JSX일 때) */
  titleText?: string;
  /**
   * true면 바깥 th를 렌더하지 않고 헤더 내용만 반환.
   * 이미 <th>로 감싼 곳에서 중첩 th를 피할 때 사용.
   */
  contentOnly?: boolean;
};

/** 정렬 마커 — th 직계 자식으로 두어 my_table 헤더 CSS(Medium/#222)를 덮지 않음 */
function SortMarker({
  active,
  dir,
}: {
  active: boolean;
  dir?: ListSortDir | null;
}) {
  const marker =
    active && dir === 'asc' ? '▲' : active && dir === 'desc' ? '▼' : '↕';
  return (
    <span
      className="sortable-th-marker"
      data-active={active ? '1' : '0'}
      aria-hidden
    >
      {marker}
    </span>
  );
}

/** 목록 테이블 헤더 — 클릭 시 오름/내림차순 토글 */
export default function SortableTh({
  label,
  sortKey,
  activeSortBy,
  activeSortDir,
  onSort,
  className,
  rowSpan,
  colSpan,
  sortable = true,
  titleText,
  contentOnly = false,
}: Props) {
  const plainTitle = titleText ?? (typeof label === 'string' ? label : sortKey);

  if (!sortable) {
    if (contentOnly) {
      return <>{label}</>;
    }
    return (
      <th className={className} rowSpan={rowSpan} colSpan={colSpan}>
        {label}
      </th>
    );
  }

  const active = activeSortBy === sortKey && !!activeSortDir;

  // 예전 th + img 정렬 아이콘과 동일: 라벨·마커를 th 직계 자식으로 둠
  // (flex 래퍼/w-100로 text-align·font CSS를 덮지 않음)
  const body = (
    <>
      {label}
      <SortMarker active={active} dir={activeSortDir} />
    </>
  );

  if (contentOnly) {
    return (
      <span
        className="pointer sortable-th-content f-medium"
        onClick={() => onSort(sortKey)}
        title={`${plainTitle} 정렬`}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSort(sortKey);
          }
        }}
        aria-sort={
          active
            ? activeSortDir === 'asc'
              ? 'ascending'
              : 'descending'
            : 'none'
        }
      >
        {body}
      </span>
    );
  }

  return (
    <th
      className={`${className ?? ''} pointer f-medium`.trim()}
      rowSpan={rowSpan}
      colSpan={colSpan}
      onClick={() => onSort(sortKey)}
      aria-sort={
        active ? (activeSortDir === 'asc' ? 'ascending' : 'descending') : 'none'
      }
      title={`${plainTitle} 정렬`}
    >
      {body}
    </th>
  );
}
