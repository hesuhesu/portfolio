export interface GetHealthRoomPassOidApiForm {
  oid: string | number;
}

export const defaultGetHealthRoomPassOidApiForm: GetHealthRoomPassOidApiForm = {
  oid: '',
};

export interface GetHealthRoomPassOidForm {
  oid?: number | null;
  diaryLogOid?: number | null;
  grade?: string;
  className?: string;
  name?: string;
  symptom?: string;
  treatment?: string;
  usingMonth?: string;
  usingDay?: string;
  usingStartTime?: string;
  usingEndTime?: string;
  teacherName?: string;
  registDt?: string;
  updateDt?: string;
  signFileOid?: number | null;
  signFileType?: string;
}

export interface PutHealthRoomPassOidApiForm {
  oid: string | number;

  grade?: string;
  className?: string;
  name?: string;
  symptom?: string;
  treatment?: string;
  usingMonth?: string;
  usingDay?: string;
  usingStartTime?: string;
  usingEndTime?: string;
}

export const defaultPutHealthRoomPassOidApiForm: PutHealthRoomPassOidApiForm = {
  oid: '',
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

export interface PutHealthRoomPassOidForm {
  oid?: number | null;
  diaryLogOid?: number | null;
  grade?: string;
  className?: string;
  name?: string;
  symptom?: string;
  treatment?: string;
  usingMonth?: string;
  usingDay?: string;
  usingStartTime?: string;
  usingEndTime?: string;
  teacherName?: string;
  registDt?: string;
  updateDt?: string;
  signFileOid?: number | null;
  signFileType?: string;
}

export interface GetHealthRoomPassApiForm {
  diaryLogOid: number | null;
}

export const defaultGetHealthRoomPassApiForm: GetHealthRoomPassApiForm = {
  diaryLogOid: null,
};

export interface GetHealthRoomPassForm {
  oid?: number | null;
  diaryLogOid?: number | null;
  grade?: string;
  className?: string;
  name?: string;
  symptom?: string;
  treatment?: string;
  usingMonth?: string;
  usingDay?: string;
  usingStartTime?: string;
  usingEndTime?: string;
  teacherName?: string;
  registDt?: string;
  updateDt?: string;
  signFileOid?: number | null;
  signFileType?: string;
}

export interface PostHealthRoomPassApiForm {
  diaryLogOid: number | null;
}

export const defaultPostHealthRoomPassApiForm: PostHealthRoomPassApiForm = {
  diaryLogOid: null,
};

export interface PostHealthRoomPassForm {
  oid?: number | null;
  diaryLogOid?: number | null;
  grade?: string;
  className?: string;
  name?: string;
  symptom?: string;
  treatment?: string;
  usingMonth?: string;
  usingDay?: string;
  usingStartTime?: string;
  usingEndTime?: string;
  teacherName?: string;
  registDt?: string;
  updateDt?: string;
  signFileOid?: number | null;
  signFileType?: string;
}
