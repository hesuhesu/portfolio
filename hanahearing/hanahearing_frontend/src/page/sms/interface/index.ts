import dayjs from 'dayjs';

export interface GetSmsCustomerListFranchiseIdApiForm {
  franchiseId: number | null;
  nameKeyword: string;
  typeList: string;
  isActive: string;
  limit: number;
  pageNo: number;
}
export const defaultGetSmsCustomerListFranchiseIdApiForm: GetSmsCustomerListFranchiseIdApiForm =
  {
    franchiseId: null,
    nameKeyword: '',
    typeList: '',
    isActive: '',
    limit: 10,
    pageNo: 1,
  };

export interface GetSmsCustomerListFranchiseIdFormItem {
  customerId: number;
  franchiseId: number;
  code: string | null;
  name: string;
  alias: string;
  type: string;
  managerId: number;
  defaultNumber: string | null;
  birth: string; // ISO 날짜 문자열 (예: "1999-01-01")
  remarks: string | null;
  isActive: boolean;
  centerName: string;
  managerName: string;
  isBeneficiary: boolean;
}
export interface GetSmsCustomerListFranchiseIdForm {
  list: GetSmsCustomerListFranchiseIdFormItem[];
  totalCount: number;
}

export interface PostSmsTemplatesListFranchiseIdApiForm {
  franchiseId: number | null;
  smsType: string;
  keyword: string;
}
export const defaultPostSmsTemplatesListFranchiseIdApiForm = {
  franchiseId: null,
  smsType: '',
  keyword: '',
};
export interface PostSmsTemplatesListFranchiseIdForm {
  smsTemplatesId: number;
  smsType: string;
  content: string;
  title: string;
}

export interface PostSmsSenderNumbersListFranchiseIdSmsTypeApiForm {
  franchiseId: number | null;
  pageNo: number;
  limit: number;
}
export const defaultPostSmsSenderNumbersListFranchiseIdSmsTypeApiForm = {
  franchiseId: null,
  pageNo: 1,
  limit: 10,
};

export interface GetSmsDataListApiForm {
  limit: number;
  pageNo: number;
  franchiseId: number | null;
  smsType: string;
  startAt: string;
  endAt: string;
  keyword: string;
}
export const defaultGetSmsDataListApiForm: GetSmsDataListApiForm = {
  limit: 10,
  pageNo: 1,
  franchiseId: null,
  smsType: 'R',
  startAt: dayjs().subtract(6, 'month').format('YYYY-MM-DD'),
  endAt: dayjs().format('YYYY-MM-DD'),
  keyword: '',
};

export interface SmsDetail {
  smsDetailId: number;
  index: number;
  centerName: string;
  customerId: number;
  content: string;
  customerName: string;
  receiverNumber: string;
  sendAt: string;
  reservationAt: string;
  scheduledTypeDetail: string;
  reservationId: number;
  discussionId: number;
  checkId: number;
  warrantyId: number;
  smsType: string;
  scheduledType: string;
}

export interface GetSmsDataListForm {
  smsDetailDataList: SmsDetail[];
  totalSize: number;
}
export interface PostSmsRemainCashForm {
  smsCnt: number;
  lmsCnt: number;
  mmsCnt: number;
}

// 문자 발송 요청 인터페이스
export interface PostSmsSendApiForm {
  /** sms 전송 [요청] */
  sender: string; // 발신자 전화번호 (필수)
  receiverList: string[]; // 수신자 전화번호 리스트 (최대 1000명)
  msg: string; // 문자 내용 (필수)
  msg_type?: 'SMS' | 'LMS' | 'MMS'; // 문자 유형 (기본값: SMS)
  title?: string; // 제목 (LMS일 경우에만 사용)
  destination?: string; // 치환 변수 (예: "%고객명%")
  rdate?: string; // 예약 날짜 (예: "20250716")
  rtime?: string; // 예약 시간 (예: "1030")
  testmode_yn?: 'Y' | 'N'; // 테스트 여부 (기본값: 'N')
  franchiseId: number | string | undefined | null;
}
export const defaultPostSmsSendApiForm: PostSmsSendApiForm = {
  sender: '', // 필수 입력 필요
  receiverList: [], // 빈 배열로 초기화
  msg: '', // 필수 입력 필요
  msg_type: 'SMS', // 기본값 SMS
  title: '', // LMS일 경우 필요
  destination: '', // 기본값 빈 문자열
  rdate: '', // 예약 안 할 경우 생략
  rtime: '', // 예약 안 할 경우 생략
  testmode_yn: 'N', // 기본값 일반 발송
  franchiseId: 0,
};
export interface PostSmsSendForm {
  result_code: string;
  message: string;
  msg_id: string;
  success_cnt: number;
  error_cnt: number;
  msg_type: string;
}

/** sms 예약 발송 예약문구 조회 [응답] */
export interface GetSmsScheduledFormForm {
  title: string;
  content: string;
}

/** sms 예약 발송 목록 조회 [요청] */
export interface GetSmsScheduledApiForm {
  limit: number;
  pageNo: number;
  franchiseId: number | null;
  type: string;
  startAt: string;
  endAt: string;
  keyword: string;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}
export const defaultGetSmsScheduledApiForm: GetSmsScheduledApiForm = {
  limit: 10,
  pageNo: 1,
  franchiseId: null,
  type: 'R',
  startAt: dayjs().startOf('month').format('YYYY-MM-DD'),
  endAt: dayjs().endOf('month').format('YYYY-MM-DD'),
  keyword: '',
  sortBy: null,
  sortDir: null,
};

/** sms 예약 발송 목록 조회 [응답] */
export interface GetSmsScheduledForm {
  dataList: GetSmsScheduledFormItem[];
  total: number;
  isEnable: boolean | null;
}
export interface GetSmsScheduledFormItem {
  msgId: string;
  franchiseId: number;
  franchiseName: string;
  customerIdString: string;
  customerNameList: string[];
  /** 수신번호(기본 연락처) */
  receiverNumber?: string | null;
  type: string;
  refId: number;
  createdAt: string;
  deletedAt: string;
  reserveAt: string;
  deleteFlag: boolean;
  /** 발송 채널: S=SMS, K=카카오 알림톡 */
  sendChannel?: string | null;
}

/** sms 예약 발송 상세 조회 [응답] */
export interface GetSmsScheduledMsgIdForm {
  result_code: number;
  message: string;
  list: GetSmsScheduledMsgIdFormItem[];
  next_yn: string;
}
export interface GetSmsScheduledMsgIdFormItem {
  mdid: string;
  type: string;
  sender: string;
  receiver: string;
  sms_state: string;
  reg_date: string;
  send_date: string;
  reserve_date: string;
}

/** sms 예약 발송 예약문구 편집 [요청] */
export interface PostSmsScheduledFormApiForm {
  franchiseId: number | null;
  type: string;
  title: string;
  content: string;
}
export const defaultPostSmsScheduledFormApiForm: PostSmsScheduledFormApiForm = {
  franchiseId: null,
  type: 'R',
  title: '',
  content: '',
};

/** sms 예약 발송 활성화, 비활성화 토글 */
export interface PostSmsScheduledAutoSendApiForm {
  franchiseId: number | null;
  type: string;
  isEnable: boolean;
}

// === 카카오 알림톡 템플릿 매칭 ===

/** 알림톡 템플릿 목록 조회 (Aligo 원본 래핑) — result.list[] 한 건 */
export interface GetKakaoTemplatesListFormItem {
  senderKey: string;
  templtCode: string;
  templtName: string;
  templtContent: string;
  templateType: string;
  status: string;
  inspStatus: string;
  buttons?: {
    name: string;
    linkType: string;
    linkTypeName: string;
  }[];
}
/** 알림톡 템플릿 목록 조회 — result 전체 (Aligo 원본) */
export interface GetKakaoTemplatesListForm {
  code: number;
  message: string;
  list: GetKakaoTemplatesListFormItem[];
  info: Record<string, number>;
}

/** 알림톡 템플릿 매칭 조회 — result[] 한 건 */
export interface GetKakaoTemplatesMatchFormItem {
  franchiseId: number;
  smsType: string;
  smsTypeDescription: string;
  templateCode: string | null;
  /** 카카오톡 발송 활성화 여부. 'Y' | 'N' | null (templateCode 가 null 이면 null) */
  kakaoSendYn: 'Y' | 'N' | null;
}

/** 알림톡 템플릿 매칭 upsert [요청] */
export interface PostKakaoTemplatesMatchApiForm {
  franchiseId: number;
  smsType: string;
  templateCode: string | null;
}

/** 알림톡 발송 여부 토글 [요청] */
export interface PostKakaoTemplatesMatchSendYnApiForm {
  franchiseId: number;
  smsType: string;
  kakaoSendYn: 'Y' | 'N';
}

// === 브랜드 메시지 템플릿 ===

/** 브랜드 템플릿 버튼 */
export interface BrandButtonForm {
  name: string;
  linkType: 'AC' | 'DS' | 'WL' | 'AL' | 'BK' | 'MD' | '';
  linkM?: string;
  linkP?: string;
  linkI?: string;
  linkA?: string;
}

/** 브랜드 템플릿 생성 [요청] */
export interface PostBrandTemplatesCreateApiForm {
  templateType: 'TEXT';
  templateName: string;
  adult: 'N';
  templateContent: string;
  templateButton?: BrandButtonForm[];
}
export const defaultPostBrandTemplatesCreateApiForm: PostBrandTemplatesCreateApiForm =
  {
    templateType: 'TEXT',
    templateName: '',
    adult: 'N',
    templateContent: '',
    templateButton: [],
  };

/** 브랜드 템플릿 목록 조회 — result.data[] 한 건 */
export interface GetBrandTemplatesListFormItem {
  templateCode: string;
  templtName: string;
  templateType: string;
  templateStatus: string;
  templateStatusLabel: string;
  sendVariable: string[];
  createAt: string;
}
