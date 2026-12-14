export interface PostV1AuthJoinApiForm {
  g_master_eml: string;
  g_master_pswd: string;
  g_master_frst_nm: string;
  g_master_last_nm: string;
  g_master_brth_ymd: string; // ISO 날짜 문자열 (예: "2025-01-23")
  g_master_gender: 'M' | 'F'; // 성별은 보통 'M' 또는 'F'
  g_master_telno: string;
  agree_service_yn: 'Y' | 'N';
  agree_privacy_yn: 'Y' | 'N';
  agree_marketing_yn: 'Y' | 'N';
  eml_cert_cd: string;
  sms_cert_cd: string;
}
export const defaultPostV1AuthJoinApiForm: PostV1AuthJoinApiForm = {
  g_master_eml: '',
  g_master_pswd: '',
  g_master_frst_nm: '',
  g_master_last_nm: '',
  g_master_brth_ymd: '', // 예: "YYYY-MM-DD"
  g_master_gender: 'M',
  g_master_telno: '',
  agree_service_yn: 'N',
  agree_privacy_yn: 'N',
  agree_marketing_yn: 'N',
  eml_cert_cd: '',
  sms_cert_cd: '',
};

export interface PostV1AuthResetPwdApiForm {
    sms_to: string;
    sms_se: string;
    sms_cert_cd: string;
    pswd: string;
}
export const defaultPostV1AuthResetPwdApiForm: PostV1AuthResetPwdApiForm = {
    sms_to: '',
    sms_se: 'A',
    sms_cert_cd: '',
    pswd: ''
}

export interface PostV1MySelectForm {
  info : {
    G_MASTER_LAST_NM: string;
    G_MASTER_GENDER: string;
    G_MASTER_TELNO: string;
    AGREE_SERVICE_YN: string;
    G_MASTER_EML: string;
    G_MASTER_FRST_NM: string;
    AGREE_PRIVACY_YN: string;
    G_MASTER_BRTH_YMD: string; // 형식: "YYYY-MM-DD"
    G_MASTER_SRVC_STTS: string; // 예: "A" (서비스 상태 코드)
    AGREE_MARKETING_YN: string;
    G_MASTER_ID: string; // UUID 형식
    GYM_LIST: string[];
  }
}

export interface PostV1MyUpdateApiForm {
    g_master_id: string; // UUID 형식
  g_master_eml: string;
  g_master_frst_nm: string;
  g_master_last_nm: string;
  g_master_brth_ymd: string; 
  g_master_gender: string; 
  agree_marketing_yn: string;
}
export const defaultPostV1MyUpdateApiForm: PostV1MyUpdateApiForm = {
    g_master_id: '',
  g_master_eml: '',
  g_master_frst_nm: '',
  g_master_last_nm: '',
  g_master_brth_ymd: '', 
  g_master_gender: '', 
  agree_marketing_yn: '',
}

export interface PostV1MyUpdatePwdApiForm {
    gym_id: string;
    g_master_id: string;
    g_master_eml: string;
    g_master_telno: string;
    sms_cert_cd: string;
    old_pswd: string;
    new_pswd: string;
}
export const defaultPostV1MyUpdatePwdApiForm : PostV1MyUpdatePwdApiForm = {
    gym_id: '',
    g_master_id: '',
    g_master_eml: '',
    g_master_telno: '',
    sms_cert_cd: '',
    old_pswd: '',
    new_pswd: '',
}

export interface PostV1MyUpdateTelNoApiForm {
    gym_id: string;
    g_master_id: string;
    g_master_eml: string;
    eml_cert_cd: string;
    old_telno: string;
    new_telno: string;
}
export const defaultPostV1MyUpdateTelNoApiForm: PostV1MyUpdateTelNoApiForm = {
    gym_id: '',
    g_master_id: '',
    g_master_eml: '',
    eml_cert_cd: '',
    old_telno: '',
    new_telno: '',
}