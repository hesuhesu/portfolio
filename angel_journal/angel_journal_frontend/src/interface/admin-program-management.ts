// 학교 별 프로그램 저옵 조회(없으면 생성) [응답]
export interface GetAdminProgramManagementForm {
  oid: number;
  schoolOid: number;
  bodyMapYn: string;
  logPopupYn: string;
  entryOffsetMin: number;
  exitOffsetMin: number;
  exitOffsetYn: string;
  studentRegistSort: number;
  employeeRegistSort: number;
  exitTimeYn: string;
  registDt: string;
  updateDt: string;
}

// 프로그램 관리 정보 수정 [요청]
export interface PatchAdminProgramManagementApiForm {
  oid: number | null;
  type: string; // BODY_MAP, LOG_POPUP, TIME, SORT
  bodyMapYn: string;
  logPopupYn: string;
  entryOffsetMin: number;
  exitOffsetMin: number;
  exitOffsetYn: string;
  studentRegistSort: string;
  employeeRegistSort: string;
}

export const defaultPatchAdminProgramManagementApiForm: PatchAdminProgramManagementApiForm =
  {
    oid: null,
    type: '',
    bodyMapYn: 'N',
    logPopupYn: 'N',
    entryOffsetMin: 0,
    exitOffsetMin: 0,
    exitOffsetYn: 'Y',
    studentRegistSort: '0',
    employeeRegistSort: '0',
  };
