import { InventoryItem } from '../../interface/management';
import { PendingItem } from '../../interface/register';

type CatalogProductShape = {
  productId: number | null;
  productCode: string | null;
  productName: string | null;
  manufacturerName: string | null;
  categoryName: string | null;
};

export function buildCatalogPendingAndInventory(
  product: CatalogProductShape,
  inventoryId: number,
  franchiseId: number,
): { pending: PendingItem; inventory: InventoryItem } {
  const pid = product.productId ?? 0;
  const inventory: InventoryItem = {
    inventoryId,
    incomingId: null,
    franchiseId: franchiseId > 0 ? franchiseId : null,
    inventoryStatus: null,
    inventoryType: '1',
    outFlag: false,
    remarks: null,
    serialNumber: '',
    earSide: null,
    productId: pid,
    ordersItemId: 0,
    productName: product.productName ?? '',
    productCode: product.productCode,
    manufacturerName: product.manufacturerName ?? '',
    categoryName: product.categoryName ?? '',
    centerName: null,
    color: '',
  };

  const pending: PendingItem = {
    inventoryId,
    incomingId: null,
    franchiseId: franchiseId > 0 ? franchiseId : null,
    inventoryStatus: null,
    inventoryType: null,
    outFlag: false,
    remarks: null,
    serialNumber: '',
    earSide: null,
    productId: pid,
    ordersItemId: 0,
    productName: product.productName ?? '',
    productCode: product.productCode,
    manufacturerName: product.manufacturerName ?? '',
    categoryName: product.categoryName ?? '',
    centerName: null,
    color: '',
  };

  return { pending, inventory };
}
