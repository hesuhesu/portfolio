/**
 * @file 추출 데이터 — 다중 그룹 공통 래퍼 (아코디언)
 * @description BL·Invoice·P/L 복수 건일 때 접기/펼치기 + 그룹 삭제
 * @see OrgWorkplaceBlock.tsx — 아코디언 패턴 참고
 */
import { useState, type ReactNode } from 'react';

interface ExtractGroupBlockProps {
  groupKey: string;
  title: string;
  /** 헤더 보조 텍스트 — Invoice No. · B/L No. 등 */
  subtitle?: string;
  groupIndex: number;
  totalGroupCount: number;
  /** 그룹 삭제 — 복수 건일 때만 노출 */
  canDeleteGroup?: boolean;
  onDeleteGroup?: () => void;
  deleteGroupAriaLabel?: string;
  children: ReactNode;
}

/** 추출 그룹 1건 — 단일은 평면, 복수는 아코디언 */
const ExtractGroupBlock = ({
  groupKey,
  title,
  subtitle,
  groupIndex,
  totalGroupCount,
  canDeleteGroup = false,
  onDeleteGroup,
  deleteGroupAriaLabel = '그룹 삭제',
  children,
}: ExtractGroupBlockProps) => {
  const collapsible = totalGroupCount > 1;
  // 복수 건 — 첫 번째만 기본 펼침
  const [open, setOpen] = useState(groupIndex === 0);

  if (!collapsible) {
    return (
      <div key={groupKey} className='shipdoc-extract-group-block'>
        <div className='flex_row_between_center shipdoc-extract-group-block__header'>
          <b className='f-14px'>{title}</b>
        </div>
        {children}
      </div>
    );
  }

  return (
    <div key={groupKey} className='shipdoc-extract-accordion'>
      <div className='shipdoc-extract-accordion__header-row'>
        <button
          type='button'
          className={`shipdoc-extract-accordion__toggle${open ? ' is-open' : ''}`}
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
        >
          <span className='shipdoc-extract-accordion__chevron' aria-hidden />
          <span className='shipdoc-extract-accordion__title-wrap'>
            <span className='shipdoc-extract-accordion__title'>{title}</span>
            {subtitle ? (
              <span className='shipdoc-extract-accordion__subtitle'>
                {subtitle}
              </span>
            ) : null}
          </span>
        </button>
        {canDeleteGroup && onDeleteGroup && (
          <button
            type='button'
            className='trash_icon shipdoc-extract-accordion__delete'
            aria-label={deleteGroupAriaLabel}
            title={deleteGroupAriaLabel}
            onClick={onDeleteGroup}
          />
        )}
      </div>
      {open ? (
        <div className='shipdoc-extract-accordion__body'>{children}</div>
      ) : null}
    </div>
  );
};

export default ExtractGroupBlock;
