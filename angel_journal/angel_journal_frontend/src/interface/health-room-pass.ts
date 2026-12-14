// oid로 보건실 이용 확인증 조회(상세) [응답]
export interface GetHealthRoomPassOidForm {
  oid: number;
  diaryLogOid: number;
  grade: string;
  className: string;
  name: string;
  symptom: string;
  treatment: string;
  usingMonth: string;
  usingDay: string;
  usingStartTime: string; // 'HH:mm:ss' 형식
  usingEndTime: string; // 'HH:mm:ss' 형식
  teacherName: string;
  registDt: string; // ISO 날짜 형식
  updateDt: string; // ISO 날짜 형식
  signFileOid: number;
  signFileType: string;
}

// diaryLogOid로 보건실 이용 확인증 조회(상세) [응답]
export interface GetHealthRoomPassForm {
  oid: number;
  diaryLogOid: number;
  grade: string;
  className: string;
  name: string;
  symptom: string;
  treatment: string;
  usingMonth: string;
  usingDay: string;
  usingStartTime: string; // 'HH:mm:ss' 형식
  usingEndTime: string; // 'HH:mm:ss' 형식
  teacherName: string;
  registDt: string; // ISO 날짜 형식
  updateDt: string; // ISO 날짜 형식
  signFileOid: number;
  signFileType: string; // 확장 가능
}

// 보건실 이용 확인증 내용 수정 [요청]
export interface PutHealthRoomPassOidApiForm {
  oid: number | null;
  grade: string;
  className: string;
  name: string;
  symptom: string;
  treatment: string;
  usingMonth: string;
  usingDay: string;
  usingStartTime: string | null;
  usingEndTime: string | null;
}
export const defaultPutHealthRoomPassOidApiForm: PutHealthRoomPassOidApiForm = {
  oid: null,
  grade: '',
  className: '',
  name: '',
  symptom: '',
  treatment: '',
  usingMonth: '',
  usingDay: '',
  usingStartTime: '',
  usingEndTime: '',
};
