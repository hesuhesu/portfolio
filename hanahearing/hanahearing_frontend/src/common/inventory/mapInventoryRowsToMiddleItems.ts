import type { InventoryElementType } from '../../page/product/management/interface/inventory';
import {
  defaultExperienceItem,
  ExperienceItemType,
} from '../../page/experience/interface';
import { defaultSaleItem, SaleItemType } from '../../page/sales/interface';

/** 재고 목록 행을 고객 상세 판매·체험 폼 itemDataList 항목으로 변환 (`InventorySelectInner`와 동일 규칙) */
export function mapInventoryRowsToSaleItems(
  dataList: InventoryElementType[],
): SaleItemType[] {
  return dataList.map((data) => ({
    ...defaultSaleItem,
    inventoryId: data.inventoryId,
    productId: data.productId,
    productName: data.productName,
    side: '',
    hideSide: data.side ?? '',
    color: data.color ?? '',
    warrantyPeriod: data.warrantyPeriod ?? '0',
    payAmount: '',
    inventoryStatusIncoming: data.inventoryStatusIncoming,
    serialNumber: data.serialNumber ?? '',
    taxType: data.taxType,
  }));
}

/** 고객 상세 T체험 폼과 동일 규칙 */
export function mapInventoryRowsToExperienceItems(
  dataList: InventoryElementType[],
): ExperienceItemType[] {
  return dataList.map((data) => ({
    ...defaultExperienceItem,
    inventoryId: data.inventoryId ?? null,
    productId: data.productId,
    productName: data.productName,
    side: data.side ?? '',
    color: data.color ?? '',
    warrantyPeriod: '0',
    payAmount: '0',
    serialNumber: data.serialNumber ?? '',
    inventoryType: data.inventoryType ?? '',
    inventoryTypeName: data.inventoryTypeName ?? '',
  }));
}
