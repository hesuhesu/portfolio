import { FILE_FIELD_TO_PARAM_MAP } from '../model';

export type AccessoryTabKey = keyof typeof FILE_FIELD_TO_PARAM_MAP;

export interface AccessoryTabItem {
  key: AccessoryTabKey;
  title: string;
  kind: 'A' | 'B';
}

// 우측 문서 목록 탭 정의(순서가 UI 표시 순서와 동일해야 함).
export const ACCESSORY_TAB_ITEMS: AccessoryTabItem[] = [
  { key: 'prescriptionFile', title: '처방전', kind: 'A' },
  { key: 'prescriptionTestFile', title: '처방전 검사지', kind: 'A' },
  { key: 'paymentReceiptFile', title: '본인부담 영수증', kind: 'A' },
  { key: 'taxInvoiceFile', title: '세금계산서(선택)', kind: 'A' },
  { key: 'hearingAidBarcodeFile', title: '보청기 바코드', kind: 'A' },
  { key: 'paymentClaimFile', title: '지급 청구서', kind: 'B' },
  { key: 'standardContractFile', title: '표준계약서', kind: 'B' },
  { key: 'authorizationFile', title: '위임장(선택)', kind: 'B' },
  { key: 'identificationFile', title: '신분증', kind: 'A' },
  { key: 'inspectionConfirmationFile', title: '검수 확인서', kind: 'A' },
  { key: 'otherDocumentsFile', title: '기타서류', kind: 'A' },
];
