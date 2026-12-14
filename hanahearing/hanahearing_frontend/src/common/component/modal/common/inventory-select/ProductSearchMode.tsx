import React from 'react';
import InvManagementModalBody from '../../../../../page/order/mod/InvManagementModalBody';
import {
  defaultInventoryElement,
  InventoryElementType,
} from '../../../../../page/product/management/interface/inventory';

interface Props {
  franchiseId: number;
  btnSelect?: (data: InventoryElementType) => any;
  btnSelect2?: (data: InventoryElementType[]) => any;
  resetModal: (depth: number) => void;
  hidePriceColumn?: boolean;
}

export default function ProductSearchMode({
  franchiseId,
  btnSelect,
  btnSelect2,
  resetModal,
  hidePriceColumn,
}: Props) {
  const createPresaleItem = (product: any): InventoryElementType => ({
    ...defaultInventoryElement,
    ...product,
    inventoryId: null, // NULL 설정 - 선결제 표시
    productId: product.productId,
    productName: product.productName,
    manufacturerId: product.manufacturerId,
    manufacturerName: product.manufacturerName || product.platformName,
    productCategoryId: product.productCategoryId,
    productCategoryName: product.productCategoryName,
    hearingAidType: product.hearingAidType,
    hearingAidTypeKor: product.hearingAidTypeKor,
    warrantyPeriod: product.warrantyPeriod,
    hqPrice: product.productPrice,
    franchisePrice: product.productPrice,
    newFranchisePrice: product.productPrice,
    side: product.productCategoryName === '보청기' ? 'Rt' : '-', // 보청기는 'Rt', 그외는 '-'
  });

  // btnSelect가 있으면 단일 선택 모드, btnSelect2만 있으면 다중 선택 모드
  const hasSelectOne = Boolean(btnSelect);
  const hasSelectMultiple = Boolean(btnSelect2);

  return (
    <InvManagementModalBody
      franchiseId={franchiseId}
      {...(hasSelectOne && {
        setSelectOne: (product: any) => {
          const presaleItem = createPresaleItem(product);
          btnSelect?.(presaleItem);
          resetModal(1);
        },
      })}
      {...(hasSelectMultiple && {
        setSelectMultiple: (products: any[]) => {
          const presaleItems = products.map(createPresaleItem);
          btnSelect2?.(presaleItems);
          resetModal(1);
        },
      })}
      depth={2}
      hidePriceColumn={hidePriceColumn}
      initialShowPrice={!hidePriceColumn}
    />
  );
}
