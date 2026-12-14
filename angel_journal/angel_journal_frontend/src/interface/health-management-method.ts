import { GetAdminHealthMethodForm } from './admin-health-method';

// oid로 건강관리쪽지 조회(상세) [응답]
export interface GetHealthManagementMethodOidForm {
  oid: number;
  diaryLogOid: number;
  grade: string;
  className: string;
  name: string;
  symptom: string;
  treatment: string;
  method: string;
  teacherName: string;
  registDt: string;
  updateDt: string;
  signFileOid: number;
  signFileType: string;
}

// diaryLogOid로 건강관리쪽지 조회(상세) [응답]
export interface GetHealthManagementMethodForm {
  oid: number;
  diaryLogOid: number;
  grade: string;
  className: string;
  name: string;
  symptom: string;
  treatment: string;
  method: string;
  teacherName: string;
  registDt: string;
  updateDt: string;
  signFileOid: number;
  signFileType: string;
}

// 건강관리쪽지 내용 수정 [요청]
export interface PutHealthManagementMethodOidApiForm {
  oid: number | null;
  grade: string;
  className: string;
  name: string;
  symptom: string;
  treatment: string;
  method: string;
  methodCode?: GetAdminHealthMethodForm;
}
export const defaultPutHealthManagementMethodOidApiForm: PutHealthManagementMethodOidApiForm =
  {
    oid: null,
    grade: '',
    className: '',
    name: '',
    symptom: '',
    treatment: '',
    method: '',
    methodCode: undefined,
  };
