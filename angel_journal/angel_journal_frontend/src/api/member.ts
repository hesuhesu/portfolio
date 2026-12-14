import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetMedicalSurveyWaitingApiForm,
  PostMedicalSurveyApiForm,
} from '../interface/medical-survey';
import {
  GetMemberOidLoginLogApiForm,
  PatchMemberMainExcelOptionApiForm,
  PatchMemberOidApiForm,
  PatchMemberOidSchoolApiForm,
  PostMemberOidSchoolApiForm,
} from '../interface/member';

const url = '/api/member';

// 내 정보 조회
export async function getMemberOidApi(
  oid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${oid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 내 로그인 기록
export async function getMemberOidLoginLogApi(
  data: GetMemberOidLoginLogApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `${url}/${data.oid}/login-log?startDate=${data.startDate}&endDate=${data.endDate}&limit=${data.limit}&pageNo=${data.pageNo}`,
    );
  } catch (err: any) {
    return err?.response;
  }
}

// 소속 학교 정보 수정
export async function patchMemberOidSchoolApi(
  data: PatchMemberOidSchoolApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/${data.oid}/school`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 유저 정보 수정
export async function patchMemberOidApi(
  data: PatchMemberOidApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/${data.oid}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// [OWNER 전용] 회원 관리자 메모 수정
export async function patchMemberOidAdminMemoApi({
  oid,
  adminMemo,
}: {
  oid: number | null;
  adminMemo: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/${oid}/admin-memo`, {
      adminMemo: adminMemo,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// [Owner 전용] 회원 비밀번호 초기화
export async function patchMemberPasswordResetApi({
  memberOid,
  newPassword,
}: {
  memberOid: number | null;
  newPassword: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/password-reset`, {
      memberOid: memberOid,
      newPassword: newPassword,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 소속 학교 추가
export async function postMemberOidSchoolApi(
  data: PostMemberOidSchoolApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/${data.oid}/school`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 학교 대기 처리(떠나기)
export async function postMemberOidSchoolOutApi({
  oid,
  schoolOid,
}: {
  oid: number | null;
  schoolOid: number | null;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/${oid}/school/out`, {
      schoolOid: schoolOid,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 천사일지 사용 해제
export async function postMemberOidQuitApi({
  oid,
  feedback,
}: {
  oid: number | null;
  feedback: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/${oid}/quit`, { feedback: feedback });
  } catch (err: any) {
    return err?.response;
  }
}

// 로그아웃
export async function postMemberSignOut(): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/sign-out`);
  } catch (err: any) {
    throw err?.response;
  }
}

// 로그인 통계 업데이트
export async function postMemberLoginStatMemUpdate(): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/login-stat`);
  } catch (err: any) {
    throw err?.response;
  }
}

// 메인페이지 엑셀 옵션 조회
export async function getMemberMainExcelOptionApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/main-excel-option`);
  } catch (err: any) {
    return err?.response;
  }
}

// 메인페이지 엑셀 옵션 수정
export async function patchMemberMainExcelOptionApi(
  data: PatchMemberMainExcelOptionApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/main-excel-option`, data);
  } catch (err: any) {
    return err?.response;
  }
}
