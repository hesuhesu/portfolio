import dayjs from 'dayjs';
import { ListSortDir } from '../../../common/utils/listSort';

export interface FittingOrderManagementSearchFilterForm {
  franchiseId: string;
  status: number;
  startDt: string;
  endDt: string;
  page: number;
  size: number;
  // 컬럼 정렬 (BE InsuranceDocumentSearchReq.sortBy/sortDir)
  sortBy: string | null;
  sortDir: ListSortDir | null;
}

export const defaultFittingOrderManagementSearchFilterForm: FittingOrderManagementSearchFilterForm =
  {
    franchiseId: '',
    status: 0,
    startDt: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
    endDt: dayjs().format('YYYY-MM-DD'),
    page: 1,
    size: 10,
    sortBy: null,
    sortDir: null,
  };

export interface InsuranceDocumentItem {
  insuranceDocumentId: number;
  franchiseId: number;
  customerId: number;
  customerName: string;
  customerAlias?: string;
  customerBirth: string;
  centerName: string;
  saleId: number;
  productId: number | null;
  productName: string;
  manufacturerId: number | null;
  progress: number;
  price: number | null;
  myCharge: number | null;
  chargeDt: string | null;
  delegate: string;
  delegateAmount: number | null;
  delegateChecked: 'Y' | 'N';
  finished: 'Y' | 'N';
  hasIdCard: 'Y' | 'N';
  inspection: string;
  prescription: string;
  isDeleted: boolean;
  canSubsidy: number | null;
  saleDate: string;
  ddayD: number | null;
  ddayM: number | null;
  submitChecked1: string | null;
  submitChecked2: string | null;
  submitChecked3: string | null;
  submitChecked4: string | null;
  submitDt1: string | null;
  submitDt2: string | null;
  submitDt3: string | null;
  submitDt4: string | null;
}

export interface FittingOrderManagementList {
  endRow: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  isFirstPage: boolean;
  isLastPage: boolean;
  list: InsuranceDocumentItem[];
  navigateFirstPage: number;
  navigateLastPage: number;
  navigatePages: number;
  navigatepageNums: number[];
  nextPage: number;
  pageNum: number;
  pageSize: number;
  pages: number;
  prePage: number;
  size: number;
  startRow: number;
  total: number;
  totalCount: number;
}

export interface InsuranceDocumentReq {
  franchiseId: number | null;
  insuranceDocumentId?: number;
  isBeneficiary: boolean | null;
  delegate: string;
  productId: number | null;
  manufacturerId: number | null;
  price: number | null;
  delegateAmount: number | null;
  myCharge: number | null;
  prescription: string;
  inspection: string;
  chargeDt: string | null;
  hasIdCard: 'Y' | 'N' | '';
  finished: 'Y' | 'N' | '';
  delegateChecked: 'Y' | 'N' | '';
  submitChecked1: string | null;
  submitChecked2: string | null;
  submitChecked3: string | null;
  submitChecked4: string | null;
  saleId: number | null;
  customerId: number | null;
  buyDt?: string;
}

export const defaultInsuranceDocumentReq: InsuranceDocumentReq = {
  franchiseId: null,
  delegate: '',
  productId: null,
  manufacturerId: null,
  price: null,
  delegateAmount: null,
  myCharge: null,
  isBeneficiary: null,
  prescription: '',
  inspection: '',
  chargeDt: '',
  hasIdCard: '',
  finished: '',
  delegateChecked: '',
  submitChecked1: '',
  submitChecked2: '',
  submitChecked3: '',
  submitChecked4: '',
  saleId: null,
  customerId: null,
};
