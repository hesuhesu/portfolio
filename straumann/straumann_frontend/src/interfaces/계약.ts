import dayjs from 'dayjs';

/**
 * 계약 등록 - 요청
 * POST /api/contract
 */
export interface PostContractApiForm {
  code: string;
  date: string;
  package: number | null;
  amount: number | null;

  image: File | null;
}

export const defaultPostContractApiForm: PostContractApiForm = {
  code: '',
  date: dayjs().format('YYYY-MM-DD'),
  package: null,
  amount: null,
  image: null,
};

/**
 * 계약 수정 - 요청
 * PATCH /api/contract
 */
export interface PatchContractApiForm {
  id: number | null;
  code: string;
  date: string;
  package: string;
  amount: number | null;

  image: File | null;
}

export const defaultPatchContractApiForm: PatchContractApiForm = {
  id: null,
  code: '',
  date: '',
  package: '',
  amount: null,
  image: null,
};

/**
 * 계약 삭제 - 요청
 * DELETE /api/contract
 */
export interface DeleteContractApiForm {
  id: number | null;
}

export const defaultDeleteContractApiForm: DeleteContractApiForm = {
  id: null,
};

/**
 * 계약 상세 조회 - 요청
 * GET /api/contract/detail/{id}
 */
export interface GetContractDetailIdApiForm {
  id: string | number;
}

export const defaultGetContractDetailIdApiForm: GetContractDetailIdApiForm = {
  id: '',
};

/**
 * 계약 상세 조회 - 응답
 * GET /api/contract/detail/{id}
 */
export interface GetContractDetailIdForm {
  contractId: number;
  code: string;
  contractDate: string;
  kindOfPackage: number;
  contractAmount: number;
  url: string;
  originalImageName: string;
  createdAt: string | null;
}

/**
 * 계약 목록 조회 - 요청
 * GET /api/contract
 */
export interface GetContractApiForm {
  limit: number | null;
  page: number | null;
  code: string;
}

export const defaultGetContractApiForm: GetContractApiForm = {
  limit: 100,
  page: 1,
  code: '',
};

/**
 * 계약 목록 조회 - 응답
 * GET /api/contract
 */
export interface GetContractForm {
  list: GetContractFormList[];
  page: number | null;
  size: number | null;
  totalCount: number | null;
  totalPage: number | null;
}

/**
 * 계약 목록 조회 - 총 금액 계산 - 요청
 * GET /api/contract/total
 */
export interface GetContractTotalApiForm {
  code: string;
}

export const defaultGetContractTotalApiForm: GetContractTotalApiForm = {
  code: '',
};

/**
 * 계약 목록 조회 - 총 금액 계산 - 응답
 * GET /api/contract/total
 */
export interface GetContractTotalForm {
  totalContractAmount: number | null;
  totalAvailableAmount: number | null;
  totalUsedAmount: number | null;
  totalRemainingAmount: number | null;
}

export interface GetContractFormList {
  contractId: number;
  code: string;
  contractDate: string;
  kindOfPackage: number;
  contractAmount: number;
  availableAmount: number;
  usedAmount: number;
  remainingAmount: number;
  url: string;
  originalImageName: string;
  createdAt: string | null;
}
