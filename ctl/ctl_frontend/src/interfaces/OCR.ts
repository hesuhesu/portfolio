import dayjs from 'dayjs';
import type { SearchFieldItem } from '../common/utils/searchField';

/**
 * 선적 서류 OCR 추출 - 요청
 * POST /api/ocr
 */
export interface PostOcrApiForm {
  blTemplateId?: string;
  invTemplateId?: string;
  plTemplateId?: string;

  files: File | null[];
}

export const defaultPostOcrApiForm: PostOcrApiForm = {
  blTemplateId: '',
  invTemplateId: '',
  plTemplateId: '',
  files: [],
};

/**
 * 선적 서류 파일 업로드 - 요청
 * POST /api/ocr/upload
 */
export interface PostOcrUploadApiForm {
  companyId?: string;

  blFile?: File | null;
  invFile?: File | null;
  ipFile?: File | null;
  plFile?: File | null;
  ocrResults: PostOcrUploadApiFormOcrResults;
}
export interface PostOcrUploadApiFormOcrResultsBillOfLanding {
  invoiceNo?: string;
  blNo?: string;
  weight?: string | number;
  pieces?: string | number;
  shipper?: string;
  consignee?: string;
  type?: string;
}

export interface PostOcrUploadApiFormOcrResultsInvoiceLines {
  materialNo?: string;
  quantity?: string | number;
  uom?: string;
  coo?: string;
  unitPrice?: string | number;
  extendedPrice?: string | number;
  hsCode?: string;
  lineNo?: string;
}

export interface PostOcrUploadApiFormOcrResultsInvoice {
  invoiceNo?: string;
  invoiceTotal?: string | number;
  exporter?: string;
  consignee?: string;
  lines?: PostOcrUploadApiFormOcrResultsInvoiceLines[];
}

export interface PostOcrUploadApiFormOcrResultsPackingList {
  invoiceNo?: string;
  pieces?: string | number;
}

export interface PostOcrUploadApiFormOcrResults {
  /** invoiceNo별 배열 (백엔드 단일 객체도 허용) */
  billOfLanding?: PostOcrUploadApiFormOcrResultsBillOfLanding[];
  invoice?: PostOcrUploadApiFormOcrResultsInvoice[];
  /** invoiceNo별 배열 (백엔드 단일 객체도 허용) */
  packingList?: PostOcrUploadApiFormOcrResultsPackingList[];
}

export const defaultPostOcrUploadApiForm: PostOcrUploadApiForm = {
  companyId: '',
  blFile: null,
  invFile: null,
  ipFile: null,
  plFile: null,
  ocrResults: {
    billOfLanding: [
      {
        invoiceNo: '',
        blNo: '',
        weight: '',
        pieces: '',
        shipper: '',
        consignee: '',
        type: '',
      },
    ],
    invoice: [
      {
        invoiceNo: '',
        invoiceTotal: '',
        exporter: '',
        lines: [
          {
            materialNo: '',
            quantity: '',
            uom: '',
            unitPrice: '',
            coo: '',
            extendedPrice: '',
            hsCode: '',
            lineNo: '',
          },
        ],
      },
    ],
    packingList: [
      {
        invoiceNo: '',
        pieces: '',
      },
    ],
  },
};

/**
 * 선적 서류 업로드 목록 조회 - 요청
 * GET /api/ocr/uploads
 */
export interface GetOcrUploadsApiForm {
  page?: string;
  size?: string;
  sortBy?: string;
  sortDirection?: string;
  documentType?: string;
  /** 컬럼별 다중 필터 (AND). API 전송 시 JSON 문자열로 직렬화 */
  searchField?: SearchFieldItem[];
}

export const defaultGetOcrUploadsApiForm: GetOcrUploadsApiForm = {
  page: '',
  size: '',
  sortBy: '',
  sortDirection: '',
  documentType: '',
  searchField: [],
};

/**
 * 선적 서류 업로드 목록 조회 - 응답
 * GET /api/ocr/uploads
 */
export interface GetOcrUploadsForm {
  contents?: GetOcrUploadsFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}
export interface GetOcrUploadsFormContents {
  id?: number;
  uploadedAt?: string;
  documentType?: string;
  fileName?: string;
  invoiceNo?: string;
  blNo?: string;
}

/**
 * 선적 서류 상세 조회 - 요청
 * GET /api/ocr/uploads/detail
 */
export interface GetOcrUploadsDetailApiForm {
  invoiceNo: string;
  documentType: string;
}

export const defaultGetOcrUploadsDetailApiForm: GetOcrUploadsDetailApiForm = {
  invoiceNo: '',
  documentType: '',
};

/**
 * 선적 서류 상세 조회 - 응답
 * GET /api/ocr/uploads/detail
 */
export interface GetOcrUploadsDetailForm {
  id?: number;
  fileName?: string;
  fileUrl?: string;
  pageCount?: number;
  documentType?: string;
  billOfLandingOcr?: GetOcrUploadsDetailFormBillOfLandingOcr;
  invoiceOcr?: GetOcrUploadsDetailFormInvoiceOcr[];
  packingListOcr?: GetOcrUploadsDetailFormPackingListOcr;
}
export interface GetOcrUploadsDetailFormBillOfLandingOcr {
  invoiceNo?: string;
  blNo?: string;
  weight?: string;
  pieces?: string;
  shipper?: string;
  consignee?: string;
  type?: string;
}

export interface GetOcrUploadsDetailFormInvoiceOcrLines {
  materialNo?: string;
  quantity?: string;
  uom?: string;
  coo?: string;
  unitPrice?: string;
  extendedPrice?: string;
  hsCode?: string;
  lineNo?: string;
}

export interface GetOcrUploadsDetailFormInvoiceOcr {
  invoiceNo?: string;
  invoiceTotal?: string;
  exporter?: string;
  consignee?: string;
  lines?: GetOcrUploadsDetailFormInvoiceOcrLines[];
}

export interface GetOcrUploadsDetailFormPackingListOcr {
  invoiceNo?: string;
  pieces?: string;
}

/**
 * 선적서류 OCR — 템플릿 목록 조회 - 요청
 * GET /api/ocr/templates
 */
export interface GetOcrTemplatesApiForm {
  companyId: string;
  page?: string;
  size?: string;
  sortBy?: string;
  sortDirection?: string;
}

export const defaultGetOcrTemplatesApiForm: GetOcrTemplatesApiForm = {
  companyId: '',
  page: '',
  size: '',
  sortBy: '',
  sortDirection: '',
};

/**
 * 선적서류 OCR — 템플릿 목록 조회 - 응답
 * GET /api/ocr/templates
 */
export interface GetOcrTemplatesForm {
  contents?: GetOcrTemplatesFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}
export interface GetOcrTemplatesFormContentsOcrColumnsCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetOcrTemplatesFormContentsOcrColumnsUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetOcrTemplatesFormContentsOcrColumns {
  id?: number;
  name?: string;
  columnName?: string;
  type?: string;
  notes?: string;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: GetOcrTemplatesFormContentsOcrColumnsCreatedBy;
  updatedBy?: GetOcrTemplatesFormContentsOcrColumnsUpdatedBy;
}

export interface GetOcrTemplatesFormContents {
  id?: number;
  name?: string;
  type?: string;
  ocrColumnCount?: number;
  ocrColumns?: GetOcrTemplatesFormContentsOcrColumns[];
}

/**
 * 선적서류 OCR — 업체 목록 조회 - 요청
 * GET /api/ocr/companies
 */
export interface GetOcrCompaniesApiForm {
  page?: string;
  size?: string;
  searchKeyword?: string;
}

export const defaultGetOcrCompaniesApiForm: GetOcrCompaniesApiForm = {
  page: '',
  size: '',
  searchKeyword: '',
};

/**
 * 선적서류 OCR — 업체 목록 조회 - 응답
 * GET /api/ocr/companies
 */
export interface GetOcrCompaniesForm {
  contents?: GetOcrCompaniesFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}
export interface GetOcrCompaniesFormContentsCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetOcrCompaniesFormContentsUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetOcrCompaniesFormContents {
  id?: number;
  name?: string;
  code?: string;
  businessNumber?: string;
  manager?: string;
  phone?: string;
  email?: string;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: GetOcrCompaniesFormContentsCreatedBy;
  updatedBy?: GetOcrCompaniesFormContentsUpdatedBy;
}

export interface PostOcrFormResultsBillOfLandingOcr {
  invoiceNo?: string;
  blNo?: string;
  weight?: string;
  pieces?: string;
  shipper?: string;
  consignee?: string;
  type?: string;
}

export interface PostOcrFormResultsInvoiceOcrLines {
  materialNo?: string;
  quantity?: string;
  uom?: string;
  coo?: string;
  unitPrice?: string;
  extendedPrice?: string;
  hsCode?: string;
  lineNo?: string;
}

export interface PostOcrFormResultsInvoiceOcr {
  invoiceNo?: string;
  invoiceTotal?: string;
  exporter?: string;
  consignee?: string;
  lines?: PostOcrFormResultsInvoiceOcrLines[];
}

export interface PostOcrFormResultsPackingListOcr {
  invoiceNo?: string;
  pieces?: string;
}

export interface PostOcrFormResults {
  fileName?: string;
  documentType?: string;
  /** invoiceNo별 배열 (단일 객체 응답도 FE에서 배열로 정규화) */
  billOfLandingOcr?:
    | PostOcrFormResultsBillOfLandingOcr
    | PostOcrFormResultsBillOfLandingOcr[];
  invoiceOcr?: PostOcrFormResultsInvoiceOcr[];
  /** invoiceNo별 배열 (단일 객체 응답도 FE에서 배열로 정규화) */
  packingListOcr?:
    | PostOcrFormResultsPackingListOcr
    | PostOcrFormResultsPackingListOcr[];
}

export interface PostOcrUploadFormBillOfLanding {
  shippingDocumentId?: number;
  identifyKey?: string;
  fileUrl?: string;
  fileName?: string;
  type?: string;
  fileSize?: number;
  pageCount?: number;
  ocrStatus?: string;
}

export interface PostOcrUploadFormInvoice {
  shippingDocumentId?: number;
  identifyKey?: string;
  fileUrl?: string;
  fileName?: string;
  type?: string;
  fileSize?: number;
  pageCount?: number;
  ocrStatus?: string;
}

export interface PostOcrUploadFormInvoicePl {
  shippingDocumentId?: number;
  identifyKey?: string;
  fileUrl?: string;
  fileName?: string;
  type?: string;
  fileSize?: number;
  pageCount?: number;
  ocrStatus?: string;
}

export interface PostOcrUploadFormPackingList {
  shippingDocumentId?: number;
  identifyKey?: string;
  fileUrl?: string;
  fileName?: string;
  type?: string;
  fileSize?: number;
  pageCount?: number;
  ocrStatus?: string;
}

export interface PostOcrUploadFormRuleEvaluations {
  invoiceNo?: string;
  progressStatusId?: number;
  evaluatedRuleCount?: number;
  outOfRangeCount?: number;
  riskScore?: number;
  degree?: string;
  status?: string;
}
