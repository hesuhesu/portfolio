export interface GetAdminProgramManagementApiForm {}

export interface GetAdminProgramManagementForm {
  oid?: number | null;
  memberOid?: number | null;
  bodyMapYn?: string;
  logPopupYn?: string;
  entryOffsetMin?: number | null;
  exitOffsetMin?: number | null;
  exitOffsetYn?: string;
  studentRegistSort?: number | null;
  employeeRegistSort?: number | null;
  registDt?: string;
  updateDt?: string;
  exitTimeYn?: string;
}

export interface PatchAdminProgramManagementApiForm {
  type: string;
  bodyMapYn?: string;
  logPopupYn?: string;
  entryOffsetMin?: number | null;
  exitOffsetMin?: number | null;
  exitOffsetYn?: string;
  studentRegistSort?: number | null;
  employeeRegistSort?: number | null;
  exitTimeYn?: string;
}

export const defaultPatchAdminProgramManagementApiForm: PatchAdminProgramManagementApiForm =
  {
    type: '',
    bodyMapYn: '',
    logPopupYn: '',
    entryOffsetMin: null,
    exitOffsetMin: null,
    exitOffsetYn: '',
    studentRegistSort: null,
    employeeRegistSort: null,
    exitTimeYn: '',
  };

export interface PatchAdminProgramManagementForm {
  oid?: number | null;
  memberOid?: number | null;
  bodyMapYn?: string;
  logPopupYn?: string;
  entryOffsetMin?: number | null;
  exitOffsetMin?: number | null;
  exitOffsetYn?: string;
  studentRegistSort?: number | null;
  employeeRegistSort?: number | null;
  registDt?: string;
  updateDt?: string;
  exitTimeYn?: string;
}
