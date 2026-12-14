import { InventoryListInner } from '../../product/management/list/features/modal/features/InventoryListInner';

/** 재고관리 페이지 — 필터·페이지네이션은 querystring 연동 (InventoryListInner page 모드) */
export default function InventoryManagementList() {
  return (
    <>
      <h3 className="page_title mb-20px">재고관리</h3>
      <InventoryListInner layoutMode="page" />
    </>
  );
}
