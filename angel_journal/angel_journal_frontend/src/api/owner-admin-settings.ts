import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetOwnerAdminSettingsSchoolSearchApiForm,
  GetOwnerAdminSettingsUserSearchApiForm,
  PatchOwnerAdminSettingsUserMembers1004BangInfoMemberOidApiForm,
  PostOwnerAdminSettingsSchoolSaveSchoolApiForm,
  PutOwnerAdminSettingsSchoolSchoolsSchoolOidApiForm,
  PutOwnerAdminSettingsUserMembersMemberOidApiForm,
} from '../interface/owner-admin-settings';

const url = '/api/owner/adminsettings';

// 회원 다중 삭제
export async function deleteOwnerAdminSettingsUserMembersApi(
  membersOids: number[],
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/user/members`, {
      data: { memberOids: membersOids },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 인증 방식 설정 조회
export async function getOwnerAdminSettingsUserConfigAuthWayApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/user/config/auth-way`);
  } catch (err: any) {
    return err?.response;
  }
}

// 회원 검색
export async function getOwnerAdminSettingsUserSearchApi(
  data: GetOwnerAdminSettingsUserSearchApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/user/search`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 회원 목록 엑셀
export async function getOwnerAdminSettingsUserExcelDownloadApi(
  data: GetOwnerAdminSettingsUserSearchApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/user/excel-download`, {
      params: data,
      responseType: 'arraybuffer',
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 회원 로그인 이력 조회
export async function getOwnerAdminSettingsUserMembersMemberOidLoginHistoryApi(
  memberOid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/user/members/${memberOid}/login-history`);
  } catch (err: any) {
    return err?.response;
  }
}

// 회원 복구
export async function patchOwnerAdminSettingsUserMembersMemberOidRestoreApi(
  memberOid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/user/members/${memberOid}/restore`);
  } catch (err: any) {
    return err?.response;
  }
}

// 회원정보 수정
export async function putOwnerAdminSettingsUserMembersMemberOidApi(
  data: PutOwnerAdminSettingsUserMembersMemberOidApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/user/members/${data.memberOid}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 천사방 회원정보 수정
export async function patchOwnerAdminSettingsUserMembers1004BangInfoMemberOidApi(
  data: PatchOwnerAdminSettingsUserMembers1004BangInfoMemberOidApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(
      `${url}/user/members/${data.memberOid}/1004-bang`,
      data,
    );
  } catch (err: any) {
    return err?.response;
  }
}

// 인증 방식 설정 수정
export async function putOwnerAdminSettingsUserConfigAuthWayApi(
  authWay: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/user/config/auth-way`, {
      authWay: authWay,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 학교 상세정보 조회
export async function getOwnerAdminSettingsSchoolSchoolOidApi(
  schoolOid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/school/${schoolOid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 학교 검색
export async function getOwnerAdminSettingsSchoolSearchApi(
  data: GetOwnerAdminSettingsSchoolSearchApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/school/search`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 학교 목록 엑셀 다운로드
export async function getOwnerAdminSettingsSchoolExcelDownloadApi(
  data: GetOwnerAdminSettingsSchoolSearchApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/school/excel`, {
      params: data,
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 학교 목록 엑셀 업로드
export async function postOwnerAdminSettingsSchoolExcelUploadApi(
  file: File,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    formData.append('file', file);

    return await baseApi.post(`${url}/school/excel`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 학교 추가
export async function postOwnerAdminSettingsSchoolSaveSchoolApi(
  data: PostOwnerAdminSettingsSchoolSaveSchoolApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/school/saveSchool`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 학교 수정
export async function putOwnerAdminSettingsSchoolSchoolsSchoolOidApi(
  data: PutOwnerAdminSettingsSchoolSchoolsSchoolOidApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/school/schools/${data?.schoolOid}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 학교 등록 신청 목록 조회 (관리자용)
export async function getOwnerAdminSettingsSchoolWaitingApi(
  keyword: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/school/waiting`, {
      params: { keyword: keyword },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 학교 등록 신청 목록 존재 여부 (관리자용)
export async function getOwnerAdminSettingsSchoolWaitingCheckApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/school/waiting-check`);
  } catch (err: any) {
    return err?.response;
  }
}

// 학교 등록 신청 - 반려 (관리자용)
export async function postOwnerAdminSettingsSchoolDenyWaitingApi(
  oid: number[],
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/school/deny-waiting`, { oid: oid });
  } catch (err: any) {
    return err?.response;
  }
}

// 학교 등록 신청 - 승인 (관리자용)
export async function postOwnerAdminSettingsSchoolAllowWaitingApi(
  oid: number[],
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/school/allow-waiting`, { oid: oid });
  } catch (err: any) {
    return err?.response;
  }
}

// 실시간 접속자 수
export async function getOwnerAdminSettingsUserRealCount(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/user/real-user`);
  } catch (err: any) {
    return err?.response;
  }
}

// 선생님 승인 대기 회원 승인 처리
export async function postOwnerAdminSettingsUerApprove(
  memberOid: number,
  schoolOid: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/user/approve`, { memberOid, schoolOid });
  } catch (err: any) {
    return err?.response;
  }
}
