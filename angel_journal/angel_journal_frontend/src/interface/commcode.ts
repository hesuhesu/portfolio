// 특정 카테고리 공통코드 목록 조회 [응답]
export interface GetCommcodeForm {
  oid: string;
  category: string;
  catName: string;
  code: string;
  codeValue: string;
}

// 처치 목록 조회 [요청]
export interface GetCommcodeSolutionApiForm {
  schoolOid: number | null;
  symptomNameList: string;
  symptomCommcodeOidList: string; // '16,17,18'
  symptomBaseOidList?: string; // '101,102'
  symptomBaseNameList?: string; // '두통,치통'
}
export const defaultGetCommcodeSolutionApiForm: GetCommcodeSolutionApiForm = {
  schoolOid: null,
  symptomNameList: '',
  symptomCommcodeOidList: '',
  symptomBaseOidList: '',
  symptomBaseNameList: '',
};

// 처치 목록 조회 [응답]
export interface GetCommcodeSolutionForm {
  category: string;
  catName: string;
  codeInfoList: GetCommcodeSolutionFormCodeInfoList[];
  qttyDose: string;
}
export interface GetCommcodeSolutionFormCodeInfoList {
  code: string;
  codeValue: string;
}
