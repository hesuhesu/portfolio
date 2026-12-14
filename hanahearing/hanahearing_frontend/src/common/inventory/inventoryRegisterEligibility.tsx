import React, { type CSSProperties, type ReactNode } from 'react';
import type { InventoryElementType } from '../../page/product/management/interface/inventory';

/** 판매 가능 — 판매/체험 등록 진입 시 최소 허용 상태 */
const SALE_STATUS_AVAILABLE = '1';

/** 재고 구분: 일반 */
const INVENTORY_TYPE_NORMAL = '1';

export type InventoryRegisterMode = 'sale' | 'experience';

/** 등록 버튼별 안내 라벨 */
const ACTION_LABEL: Record<InventoryRegisterMode, string> = {
  sale: '판매 등록',
  experience: 'T체험 등록',
};

/** 등록 가능 재고 상태 (판매·T체험 공통) */
const ELIGIBLE_RULES_BY_MODE: Record<InventoryRegisterMode, readonly string[]> =
  {
    sale: ['재고 구분: 일반', '판매 상태: 판매 가능'],
    experience: ['판매 상태: 판매 가능'],
  };

/** 안내 모달에 노출할 문제 상품 최대 개수 */
const PROBLEM_PREVIEW_LIMIT = 5;

/** 조건 불만족 재고만 반환 */
export function filterIneligibleInventoryRegisterRows(
  items: InventoryElementType[],
  mode: InventoryRegisterMode,
): InventoryElementType[] {
  return items.filter(
    (row) =>
      row.inventoryStatusSale !== SALE_STATUS_AVAILABLE ||
      (mode === 'sale' && row.inventoryType !== INVENTORY_TYPE_NORMAL),
  );
}

/** 상품명이 비어 있을 때 사용할 표시 라벨 */
function getDisplayLabel(row: InventoryElementType): string {
  const name = row.productName?.trim();
  if (name) return name;
  return `재고번호 ${String(row.inventoryId ?? '-')}`;
}

/**
 * 재고관리 → 판매·T체험 등록 진입 전 검증 메시지.
 * 등록 버튼별 가능한 재고 상태를 안내하고, 문제가 되는 상품명을 한 줄씩 나열한다.
 *
 * 반환값을 ReactNode 로 두는 이유: 알림 모달은 `<p className="p_malert">{contents}</p>`
 * 안에 그대로 렌더링되며, `\n` 만으로는 줄바꿈이 적용되지 않기 때문.
 */
export function getInventoryRegisterValidationMessage(
  items: InventoryElementType[],
  mode: InventoryRegisterMode,
): ReactNode | null {
  const invalid = filterIneligibleInventoryRegisterRows(items, mode);
  if (invalid.length === 0) return null;

  const action = ACTION_LABEL[mode];
  const eligibleRules = ELIGIBLE_RULES_BY_MODE[mode];
  const previewItems = invalid.slice(0, PROBLEM_PREVIEW_LIMIT);
  const overflowCount = invalid.length - previewItems.length;

  const blockStyle: CSSProperties = {
    display: 'block',
    textAlign: 'left',
  };
  const sectionStyle: CSSProperties = {
    ...blockStyle,
    marginTop: 12,
    fontWeight: 600,
  };

  return (
    <>
      <span style={{ ...blockStyle, fontWeight: 600 }}>
        선택한 재고 중 {action}할 수 없는 항목이 있습니다.
      </span>

      <span style={sectionStyle}>[{action} 가능 조건]</span>
      {eligibleRules.map((rule) => (
        <span key={rule} style={blockStyle}>
          - {rule}
        </span>
      ))}

      <span style={sectionStyle}>[문제 상품 ({invalid.length}건)]</span>
      {previewItems.map((row, idx) => (
        <span key={`${row.inventoryId ?? 'idx'}-${idx}`} style={blockStyle}>
          - {getDisplayLabel(row)}
        </span>
      ))}
      {overflowCount > 0 && (
        <span style={blockStyle}>- 외 {overflowCount}건</span>
      )}
    </>
  );
}
