// 통화 상태
export enum CallStatus {
  RECEIVE_WAITING = 'RECEIVE_WAITING', // 수신 대기
  RECEIVE_ING = 'RECEIVE_ING', // 수신 중
  RECEIVE_MISS = 'RECEIVE_MISS', // 수신 부재 중
  RECEIVE_END = 'RECEIVE_END', // 수신 종료
  SEND_WAITING = 'SEND_WAITING', // 발신 대기
  SEND_ING = 'SEND_ING', // 발신 중
  SEND_MISS = 'SEND_MISS', // 발신 부재 중
  SEND_END = 'SEND_END', // 발신 종료
  ON_CALL = 'ON_CALL', // KT 404·회선/상대 통화중(busy)
}

// 통화 기록 신규 등록 [요청]
export interface PostCallHistoryApiForm {
  phoneNumber: string;
  callStatus: CallStatus;
  eventId: string;
  memo?: string;
  receivedAt?: string;
  franchisePhoneNumber?: string;
}

// 통화 기록 신규 등록 [응답]
export interface PostCallHistoryForm {
  callHistoryCustomerPhoneNumberId: number;
  callHistoryId: number;
  eventId: string;
  phoneNumberInfo: PostCallHistoryFormItem;
  memo: string;
  receivedAt: string;
}

export interface PostCallHistoryFormItem {
  customerPhoneNumberId: number;
  customerInfo: CustomerInfo;
  phoneType: string;
  number: string;
  defaultFlag: boolean;
  numberInfo: NumberInfo;
}

export interface CustomerInfo {
  customerId: number;
  name: string;
  customerAlias?: string;
}

export interface NumberInfo {
  customerPhoneNumberId: number;
  customerId: number;
  phoneType: string;
  number: string;
  defaultFlag: boolean;
}
