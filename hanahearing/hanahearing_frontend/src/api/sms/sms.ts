import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  GetSmsCustomerListFranchiseIdApiForm,
  GetSmsDataListApiForm,
  GetSmsScheduledApiForm,
  PostBrandTemplatesCreateApiForm,
  PostKakaoTemplatesMatchApiForm,
  PostKakaoTemplatesMatchSendYnApiForm,
  PostSmsScheduledAutoSendApiForm,
  PostSmsScheduledFormApiForm,
  PostSmsSendApiForm,
  PostSmsSenderNumbersListFranchiseIdSmsTypeApiForm,
  PostSmsTemplatesListFranchiseIdApiForm,
} from '../../page/sms/interface/index';

// 1. sms 관리(자동 문자 발송 관리) 컨트롤러

const url = 'api/sms';

export async function getSmsCustomerListFranchiseIdApi(
  data: GetSmsCustomerListFranchiseIdApiForm,
): Promise<DefaultResType> {
  // 문자 발송 전송 대상 검색
  try {
    return await baseApi.get(`${url}/customer/list/${data?.franchiseId}`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postSmsSendApi(
  data: PostSmsSendApiForm,
  image1: Blob | File | null,
  image2: Blob | File | null,
  image3: Blob | File | null,
): Promise<DefaultResType> {
  // sms 전송
  try {
    const formData = new FormData();

    // req를 JSON으로 Blob 처리
    formData.append(
      'req',
      new Blob([JSON.stringify(data)], { type: 'application/json' }),
    );

    // 이미지가 있다면 추가
    if (image1) formData.append('image1', image1);
    if (image2) formData.append('image2', image2);
    if (image3) formData.append('image3', image3);

    // axios 요청
    return await baseApi.post(`${url}/send`, formData, {
      headers: {
        // 생략 가능: axios가 boundary 포함한 multipart 헤더 자동 설정
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postSmsRemainCashApi(
  franchiseId: number | null,
): Promise<DefaultResType> {
  // 남은 발송가능 건수 확인
  try {
    return await baseApi.post(`${url}/remain-cash/${franchiseId}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 2. sms 발신번호 관리 컨트롤러

const url2 = 'api/sms/sender-numbers';

export async function deleteSmsSenderNumbersFranchiseIdApi(
  franchiseId: number,
  senderNumbersIdList: number[],
): Promise<DefaultResType> {
  // 선택한 sms 발신번호 삭제하기
  try {
    return await baseApi.delete(`${url2}/${franchiseId}`, {
      data: { senderNumbersIdList: senderNumbersIdList },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getSmsSenderNumbersFranchiseIdSenderNumbersIdApi(
  franchiseId: number,
  senderNumbersId: number,
): Promise<DefaultResType> {
  // sms 발신번호 상세 조회
  try {
    return await baseApi.get(
      `${url}/sender-numbers/${franchiseId}/${senderNumbersId}`,
      {},
    );
  } catch (err: any) {
    return err?.response;
  }
}

export async function postSmsSenderNumbersFranchiseIdSmsTypeApi(
  franchiseId: number,
  smsType: string,
  phoneNumber: string,
  numberName: string,
): Promise<DefaultResType> {
  // sms 발신번호 생성
  try {
    return await baseApi.post(
      `${url}/sender-numbers/${franchiseId}/${smsType}`,
      { phoneNumber: phoneNumber, numberName: numberName },
    );
  } catch (err: any) {
    return err?.response;
  }
}

export async function postSmsSenderNumbersListFranchiseIdSmsTypeApi(
  data: PostSmsSenderNumbersListFranchiseIdSmsTypeApiForm,
  smsType: string,
): Promise<DefaultResType> {
  // sms 발신번호 목록 조회
  try {
    return await baseApi.post(
      `${url}/sender-numbers/list/${data?.franchiseId}/${smsType}`,
      data,
    );
  } catch (err: any) {
    return err?.response;
  }
}

export async function putSmsSenderNumbersFranchiseIdSenderNumbersIdApi(
  franchiseId: number,
  senderNumbersId: number,
  phoneNumber: string,
): Promise<DefaultResType> {
  // sms 발신번호 수정하기
  try {
    return await baseApi.put(
      `${url}/sender-numbers/${franchiseId}/${senderNumbersId}`,
      { senderNumbersId: senderNumbersId, phoneNumber: phoneNumber },
    );
  } catch (err: any) {
    return err?.response;
  }
}

export async function putSmsSenderNumbersDefaultFranchiseIdApi({
  senderNumbersId,
  franchiseId,
}: {
  franchiseId: number | null;
  senderNumbersId: number | null;
}): Promise<DefaultResType> {
  // 가맹점 sms 대표번호 수정하기
  try {
    return await baseApi.put(`${url}/sender-numbers/default/${franchiseId}`, {
      senderNumbersId: senderNumbersId,
      franchiseId: franchiseId,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 3. sms 예약 발송 관리 컨트롤러

const url3 = 'api/sms/scheduled';

export async function deleteSmsScheduledApi(data: {
  msgIdList: string[];
  franchiseId: number | null;
}): Promise<DefaultResType> {
  // sms 예약 발송 취소
  try {
    return await baseApi.delete(`${url3}`, { data });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getSmsScheduledFormApi({
  franchiseId,
  type,
}: {
  franchiseId: number | null;
  type: string;
}): Promise<DefaultResType> {
  // sms 예약 발송 예약문구 조회
  try {
    return await baseApi.get(`${url3}/form`, {
      params: { franchiseId: franchiseId, type: type },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getSmsScheduledApi(
  data: GetSmsScheduledApiForm,
): Promise<DefaultResType> {
  // sms 예약 발송 목록 조회
  try {
    return await baseApi.get(`${url3}`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getSmsScheduledMsgIdApi({
  msgId,
  franchiseId,
}: {
  msgId: string;
  franchiseId: number | null;
}): Promise<DefaultResType> {
  // sms 예약 발송 상세 조회
  try {
    return await baseApi.get(`${url3}/${msgId}?franchiseId=${franchiseId}`);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postSmsScheduledFormApi(
  data: PostSmsScheduledFormApiForm,
): Promise<DefaultResType> {
  // sms 예약 발송 예약문구 편집
  try {
    return await baseApi.post(`${url3}/form`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postSmsScheduledAutoSendApi(
  data: PostSmsScheduledAutoSendApiForm,
): Promise<DefaultResType> {
  // sms 예약 발송 예약문구 편집
  try {
    return await baseApi.post(`${url3}/autosend`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 4. sms 저장 문구 컨트롤러

const url4 = 'api/sms/templates';

export async function deleteSmsTemplatesFranchiseIdApi(
  franchiseId: number,
  smsTemplatesIds: number[],
): Promise<DefaultResType> {
  // sms 예약 문구 삭제
  try {
    return await baseApi.delete(`${url4}/${franchiseId}`, {
      data: smsTemplatesIds,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getSmsTemplatesFranchiseIdSmsTemplatesIdApi(
  franchiseId: number,
  smsTemplatesId: number,
): Promise<DefaultResType> {
  // sms 예약 문구 상세조회
  try {
    return await baseApi.get(`${url4}/${franchiseId}/${smsTemplatesId}`, {});
  } catch (err: any) {
    return err?.response;
  }
}
export async function postSmsTemplatesFranchiseIdApi({
  franchiseId,
  smsType,
  content,
  title,
}: {
  franchiseId: number | null;
  title: string;
  smsType: string;
  content: string;
}): Promise<DefaultResType> {
  // sms 예약 문구 생성
  try {
    return await baseApi.post(`${url4}/${franchiseId}`, {
      smsType: smsType,
      content: content,
      title: title,
    });
  } catch (err: any) {
    return err?.response;
  }
}
export async function postSmsTemplatesListFranchiseIdApi(
  data: PostSmsTemplatesListFranchiseIdApiForm,
): Promise<DefaultResType> {
  // sms 예약 문구 조회
  try {
    return await baseApi.post(`${url4}/list/${data?.franchiseId}`, data);
  } catch (err: any) {
    return err?.response;
  }
}
export async function putSmsTemplatesFranchiseIdSmsTemplatesIdApi(
  franchiseId: number | null,
  smsTemplatesId: number,
  title: string,
  content: string,
): Promise<DefaultResType> {
  // sms 예약 문구 수정
  try {
    return await baseApi.put(`${url4}/${franchiseId}/${smsTemplatesId}`, {
      title: title,
      content: content,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// ???

export async function getSmsDataListApi(
  data: GetSmsDataListApiForm,
): Promise<DefaultResType> {
  // sms 예약 목록 조회
  try {
    return await baseApi.get(`${url}/data/list`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

// 5. 카카오 알림톡 템플릿 매칭 컨트롤러

const url5 = 'api/sms/kakao';

export async function postKakaoTemplatesListApi(): Promise<DefaultResType> {
  // 알림톡 템플릿 목록 조회 (sender franchise 기준)
  try {
    return await baseApi.post(`${url5}/templates/list`);
  } catch (err: any) {
    return err?.response;
  }
}

export async function getKakaoTemplatesMatchApi({
  franchiseId,
}: {
  franchiseId: number | null;
}): Promise<DefaultResType> {
  // 알림톡 템플릿 매칭 전체 조회 (SmsTemplateDefault 10종 + 미매칭은 null)
  try {
    return await baseApi.get(`${url5}/templates/match`, {
      params: { franchiseId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postKakaoTemplatesMatchApi(
  data: PostKakaoTemplatesMatchApiForm,
): Promise<DefaultResType> {
  // 알림톡 템플릿 매칭 upsert (templateCode null/blank 시 삭제)
  try {
    return await baseApi.post(`${url5}/templates/match`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postKakaoTemplatesMatchSendYnApi(
  data: PostKakaoTemplatesMatchSendYnApiForm,
): Promise<DefaultResType> {
  // 알림톡 발송 여부 토글 (template_code 유지, kakao_send_yn만 업데이트)
  try {
    return await baseApi.post(`${url5}/templates/match/send-yn`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 6. 브랜드 메시지 템플릿 컨트롤러

const url6 = 'api/sms/brand';

export async function postBrandTemplatesCreateApi(
  data: PostBrandTemplatesCreateApiForm,
): Promise<DefaultResType> {
  // 브랜드 메시지 템플릿 생성 (승인 불필요, 즉시 사용 가능)
  try {
    return await baseApi.post(`${url6}/templates/create`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postBrandTemplatesListApi(): Promise<DefaultResType> {
  // 브랜드 메시지 템플릿 목록 조회 (sender franchise 기준)
  try {
    return await baseApi.post(`${url6}/templates/list`);
  } catch (err: any) {
    return err?.response;
  }
}
