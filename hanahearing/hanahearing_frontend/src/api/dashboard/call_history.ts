import { DefaultResType, SuccessType } from '../../common/types/response';
import axios from 'axios';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  PostCallHistoryApiForm,
  PostCallHistoryForm,
} from '../../page/dashboard/drawer/call/interface/call_history';

const url = 'api/call-history';

export async function firstCallApi(): Promise<any> {
  // 통화 정보 첫 조회
  try {
    return await axios.get(`${process.env.REACT_APP_CALL_TEST}`);
  } catch (err: any) {
    return err?.response;
  }
}
export async function callAgainApi(callId: string): Promise<any> {
  // 통화 정보 초당 조회
  try {
    return await axios.get(
      `${process.env.REACT_APP_CALL_TEST}?lastEventId=${callId}`,
      { timeout: 8000 },
    );
  } catch (err: any) {
    return err?.response;
  }
}

export async function deleteCallHistoryCallHistoryIdApi( // 통화 기록 삭제
  callHistoryId: number,
): Promise<SuccessType<any>> {
  try {
    return await baseApi.delete(`${url}/${callHistoryId}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 특정 전화번호 정보 목록 조회
export async function getCallHistoryNumberListApi({
  phoneNumber,
  franchiseId,
}: {
  phoneNumber: string;
  franchiseId: number | null;
}): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/calendar`, {
      params: {
        phoneNumber: phoneNumber,
        franchiseId: franchiseId,
      },
    });
  } catch (err: any) {
    throw err?.response;
  }
}

// 통화 기록 상태 수정
export async function patchCallHistoryCallHistoryIdApi(
  data: any,
): Promise<SuccessType<any>> {
  try {
    return await baseApi.patch(url, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 통화기록 - 고객전화 연결
export async function patchCallHistoryCallHistoryIdPhoneNumberApi(
  data: any,
): Promise<SuccessType<any>> {
  try {
    return await baseApi.patch(
      `${url}/${data?.callHistoryId}/phone-number`,
      data,
    );
  } catch (err: any) {
    return err?.response;
  }
}

export async function postCallHistoryApi( // 통화 기록 신규 등록
  data: PostCallHistoryApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, { list: data });
  } catch (err: any) {
    return err?.response;
  }
}

// 통화 기록 일정관리 우측
export async function getCallHistoryCardApi({
  franchiseId,
  date,
}: {
  franchiseId: number | null;
  date: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/card`, {
      params: {
        franchiseId: franchiseId,
        date: date,
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 통화 기록 메모 수정
export async function patchCallHistoryIdMemoApi({
  id,
  memo,
}: {
  id: number;
  memo: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/${id}/memo`, { id: id, memo: memo });
  } catch (err: any) {
    return err?.response;
  }
}
