import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  PostAdminMemberAllowDenyApiForm,
  PostAdminMemberSendOutApiForm,
  PostAdminMemberTransferAdminApiForm,
} from '../interface/admin-member-using-list';

const url = '/api/admin/member';
const userUrl = '/api/member'; // 권한 수정으로 인해 url  분리

// 일지 사용 현황
export async function getAdminMemberUsingListApi(
  schoolOid: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${userUrl}/using-list?schoolOid=${schoolOid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 관리자 권한 양도하기
export async function postAdminMemberTransferAdminApi(
  data: PostAdminMemberTransferAdminApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/transfer-admin`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 관리자 권한 양도하기
export async function postAdminMemberSendOutApi(
  data: PostAdminMemberSendOutApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/send-out`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 관리자 권한 양도하기
export async function postAdminMemberAllowDenyApi(
  data: PostAdminMemberAllowDenyApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/allow-deny`, data);
  } catch (err: any) {
    return err?.response;
  }
}
