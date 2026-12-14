/**
 * 거래처 드롭박스 조회 - 요청
 * GET /api/vendor/common
 */
export interface GetVendorCommonApiForm {}

/**
 * 거래처 드롭박스 조회 - 응답
 * GET /api/vendor/common
 */
export interface GetVendorCommonForm {
  code: string;
  name: string;
}

/**
 * 거래처 상세정보 조회 - 요청
 * GET /api/vendor/common/detail
 */
export interface GetVendorCommonDetailApiForm {
  code: string;
}

export const defaultGetVendorCommonDetailApiForm: GetVendorCommonDetailApiForm =
  {
    code: '',
  };

/**
 * 거래처 상세정보 조회 - 응답
 * GET /api/vendor/common/detail
 */
export interface GetVendorCommonDetailForm {
  code: string;
  bizNumber: string;
  name: string;
  city: string;
  street1: string;
  street2: string;
  typeOfIndustry: string;
  typeOfBusiness: string;
  representative: string;
}
