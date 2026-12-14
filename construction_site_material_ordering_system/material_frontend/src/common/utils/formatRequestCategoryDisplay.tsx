/**
 * @file 지급/구매요청 — 카테고리 정규화 표시 (원문 미표시)
 */
import React from 'react';
import type { MaterialSearchCategoryItem } from '../../interface/material';
import { parsingCategoryList } from './parsingCategoryList';
import { resolveRocketSearchCategorySelectLabel } from './rocketSearchCategoryOptions';

/** CategoryParser.parseCategory FE 대응 — 목록·모달 표시용 */
export const normalizeCategoryLabel = (raw?: string | null): string => {
  if (!raw?.trim()) return '';
  return parsingCategoryList(raw) || raw.trim();
};

/** meta·options 있으면 norm label, 없으면 parsing fallback */
export const resolveRequestCategoryNormLabel = (
  raw?: string | null,
  list?: MaterialSearchCategoryItem[],
  options?: Array<{ value: string; label: string }>,
): string => {
  if (!raw?.trim()) return '';
  const fromMeta = resolveRocketSearchCategorySelectLabel(list, raw, options);
  if (fromMeta) return fromMeta;
  return normalizeCategoryLabel(raw);
};

/** @deprecated 원문 hint 미사용 — 호환용 false */
export const shouldShowCategoryRawHint = (
  _raw?: string | null,
  _norm?: string,
): boolean => false;

type CategoryLabelProps = {
  raw?: string | null;
};

/** 정규화 라벨만 표시 */
export const RequestCategoryLabel = ({ raw }: CategoryLabelProps) => {
  if (!raw?.trim()) return null;
  return <>{normalizeCategoryLabel(raw)}</>;
};

export const renderRequestCategorySegments = (
  parts: Array<string | null | undefined>,
  mobile = false,
) => {
  const filtered = parts.map((p) => p?.trim()).filter(Boolean) as string[];
  if (!filtered.length) return null;

  return filtered.map((raw, idx) => (
    <React.Fragment key={`${raw}-${idx}`}>
      <RequestCategoryLabel raw={raw} />
      {idx < filtered.length - 1 && (
        <span className={mobile ? 'separator mo-sep' : 'separator'}>|</span>
      )}
    </React.Fragment>
  ));
};

export const renderRequestProductDisplay = (
  product?: string | null,
  mobile = false,
) => {
  if (!product?.trim()) return null;
  const parts = product
    .split('|')
    .map((p) => p.trim())
    .filter(Boolean);
  return renderRequestCategorySegments(parts, mobile);
};

type SelectedCategoryDisplayProps = {
  parts: Array<string | null | undefined>;
  /** 저장된 norm 라벨 (담은 자재 목록 등) */
  normParts?: Array<string | null | undefined>;
  /** 선택 중 자재 — API meta 기반 norm */
  categoryLists?: Array<MaterialSearchCategoryItem[] | undefined>;
  optionsLists?: Array<Array<{ value: string; label: string }> | undefined>;
  mobile?: boolean;
  /** 카테고리 : 접두어 */
  labelPrefix?: string;
  /** @deprecated 원문 2줄 표시 제거 — 호환용 무시 */
  showAllCategoryRawOnSecondLine?: boolean;
};

/** 선택된·담은 자재 — 카테고리 정규화 라벨만 */
export const RequestSelectedCategoryDisplay = ({
  parts,
  normParts,
  categoryLists,
  optionsLists,
  mobile = false,
  labelPrefix,
}: SelectedCategoryDisplayProps) => {
  const entries = parts
    .map((raw, idx) => {
      const trimmed = raw?.trim();
      if (!trimmed) return null;
      const norm =
        normParts?.[idx]?.trim() ||
        resolveRequestCategoryNormLabel(
          trimmed,
          categoryLists?.[idx],
          optionsLists?.[idx],
        );
      return { raw: trimmed, norm: norm || trimmed };
    })
    .filter(Boolean) as Array<{ raw: string; norm: string }>;

  if (!entries.length) return null;

  const sepClass = mobile ? 'separator mo-sep' : 'separator';

  return (
    <p>
      {labelPrefix}
      {entries.map((entry, idx) => (
        <React.Fragment key={`${entry.raw}-${idx}`}>
          {entry.norm}
          {idx < entries.length - 1 && <span className={sepClass}>|</span>}
        </React.Fragment>
      ))}
    </p>
  );
};

/** 담은 요청 자재 목록 — 정규 카테고리만 ` | ` 연결 */
export const formatRequestCartCategoryLabel = (item: {
  category1?: string | null;
  category2?: string | null;
  category3?: string | null;
  formCategory1?: string | null;
  formCategory2?: string | null;
  formCategory3?: string | null;
}) => {
  const fromForm = [
    item.formCategory1,
    item.formCategory2,
    item.formCategory3,
  ]
    .map((v) => (v ?? '').trim())
    .filter(Boolean);
  if (fromForm.length) return fromForm.join(' | ');

  return [item.category1, item.category2, item.category3]
    .map((v) => normalizeCategoryLabel(v))
    .filter(Boolean)
    .join(' | ');
};

/** 상세 API 카테고리 스냅샷 필드 */
export type RequestCategorySnapshotFields = {
  category1?: string | null;
  category2?: string | null;
  category3?: string | null;
  category1Raw?: string | null;
  category2Raw?: string | null;
  category3Raw?: string | null;
  formCategory1?: string | null;
  formCategory2?: string | null;
  formCategory3?: string | null;
};

/** 상세 → 품목변경 cascade (category*=원문) */
export const mapDetailCategoryForItemChange = (
  detail: RequestCategorySnapshotFields,
) => ({
  category1: detail.category1Raw ?? detail.category1 ?? '',
  category2: detail.category2Raw ?? detail.category2 ?? '',
  category3: detail.category3Raw ?? detail.category3 ?? '',
  formCategory1: detail.formCategory1 ?? detail.category1 ?? '',
  formCategory2: detail.formCategory2 ?? detail.category2 ?? '',
  formCategory3: detail.formCategory3 ?? detail.category3 ?? '',
});

/** 상세 품목 표시 — 요청 스냅샷 원문 (category*_raw → category* → 자재 fallback) */
export const buildDetailCategoryRawParts = (
  detail: RequestCategorySnapshotFields,
): Array<string | undefined> => [
  detail.category1Raw?.trim() || detail.category1?.trim() || undefined,
  detail.category2Raw?.trim() || detail.category2?.trim() || undefined,
  detail.category3Raw?.trim() || detail.category3?.trim() || undefined,
];

/** 상세 품목 표시 — norm 라벨 배열 */
export const buildDetailCategoryNormParts = (
  detail: RequestCategorySnapshotFields,
): string[] => {
  const rawParts = buildDetailCategoryRawParts(detail);
  const formParts = [
    detail.formCategory1,
    detail.formCategory2,
    detail.formCategory3,
  ];
  const catParts = [detail.category1, detail.category2, detail.category3];

  return formParts
    .map((form, idx) => {
      const formTrim = form?.trim();
      const rawTrim = rawParts[idx]?.trim();
      const catTrim = catParts[idx]?.trim();

      if (formTrim && rawTrim && formTrim !== rawTrim) return formTrim;
      if (formTrim) return normalizeCategoryLabel(formTrim) || formTrim;
      if (rawTrim) return normalizeCategoryLabel(rawTrim) || rawTrim;
      if (catTrim) return normalizeCategoryLabel(catTrim) || catTrim;
      return '';
    })
    .filter((p) => p.length > 0);
};

/** 상세 모달 RequestSelectedCategoryDisplay props */
export const resolveDetailCategoryDisplayProps = (
  detail: RequestCategorySnapshotFields | null | undefined,
) => ({
  parts: buildDetailCategoryRawParts(detail ?? {}),
  normParts: buildDetailCategoryNormParts(detail ?? {}),
});

/** 담은 자재 저장용 norm 라벨 배열 */
export const buildRequestCategoryNormParts = (
  raws: Array<string | null | undefined>,
  lists?: Array<MaterialSearchCategoryItem[] | undefined>,
  optionsLists?: Array<Array<{ value: string; label: string }> | undefined>,
): Array<string | undefined> =>
  raws.map((raw, idx) => {
    const norm = resolveRequestCategoryNormLabel(
      raw,
      lists?.[idx],
      optionsLists?.[idx],
    );
    return norm || undefined;
  });

/** 직접입력 담기 — category*는 원문 유지, formCategory*에 정규화 라벨 저장 */
export const buildDirectInputCategoryPayload = (data: {
  category1?: string | null;
  category2?: string | null;
  category3?: string | null;
}) => {
  const category1 = data.category1?.trim() ?? '';
  const category2 = data.category2?.trim() ?? '';
  const category3 = data.category3?.trim() ?? '';

  return {
    category1,
    category2,
    category3,
    formCategory1: category1 ? normalizeCategoryLabel(category1) : '',
    formCategory2: category2 ? normalizeCategoryLabel(category2) : '',
    formCategory3: category3 ? normalizeCategoryLabel(category3) : '',
  };
};
