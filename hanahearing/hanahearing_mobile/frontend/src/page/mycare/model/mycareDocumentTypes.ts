/** 문서함 필터 탭 */
export type MyCareDocumentCategory =
  | 'all'
  | 'contract'
  | 'subsidy'
  | 'warranty'
  | 'receipt'
  | 'report';

export interface MyCareDocumentItem {
  id: string;
  title: string;
  date: string;
  /** 등록일·원본 파일명 등 부가 정보 */
  subtitle: string;
  category: Exclude<MyCareDocumentCategory, 'all'>;
  icon: string;
  fileUrl: string | null;
  fileOrgName: string | null;
  saleId: number | null;
}

export interface MyCareDocumentCategoryTab {
  id: MyCareDocumentCategory;
  label: string;
}

export const MYCARE_DOCUMENT_CATEGORY_TABS: MyCareDocumentCategoryTab[] = [
  { id: 'all', label: '전체' },
  { id: 'contract', label: '계약서' },
  { id: 'subsidy', label: '급여 서류' },
  { id: 'warranty', label: '보증서' },
  { id: 'receipt', label: '영수증' },
  { id: 'report', label: '검사/리포트' },
];
