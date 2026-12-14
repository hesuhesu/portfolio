import { type ReactNode, useState } from 'react';

type OrgWorkplaceBlockProps = {
  title: string;
  children: ReactNode;
  /** 마운트 시 펼침 여부 (기본 true) */
  defaultOpen?: boolean;
};

/**
 * 사업장(전사) 단위 조직 트리 래퍼 — 헤더 클릭으로 트리 영역 접기/펼치기
 */
export function OrgWorkplaceBlock({
  title,
  children,
  defaultOpen = true,
}: OrgWorkplaceBlockProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className='org_workplace_accordion'>
      <button
        type='button'
        className={`org_workplace_accordion__header${open ? ' is-open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className='org_workplace_accordion__chevron' aria-hidden />
        <span className='org_workplace_accordion__title'>{title}</span>
      </button>
      {open ? (
        <div className='org_workplace_accordion__body'>{children}</div>
      ) : null}
    </div>
  );
}
