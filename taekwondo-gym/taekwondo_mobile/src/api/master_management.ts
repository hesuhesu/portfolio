import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  PostV1AuthJoinApiForm,
  PostV1AuthResetPwdApiForm,
  PostV1MyUpdateApiForm,
  PostV1MyUpdatePwdApiForm,
  PostV1MyUpdateTelNoApiForm,
} from '../interface/master_management';

const url = 'api/v1';

export async function postV1AuthEmailSearchApi(
  sms_to: string,
  sms_se: string,
  sms_cert_cd: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/auth/email-search`, {
      sms_to: sms_to,
      sms_cert_cd: sms_cert_cd,
      sms_se: sms_se,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1AuthJoinApi(
  data: PostV1AuthJoinApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/auth/join`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1AuthResetPwdApi(
  data: PostV1AuthResetPwdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/auth/reset-pwd`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1MySelectApi(
  g_master_id: string | null,
  g_master_eml: string | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/my/select`, {
      g_master_id: g_master_id,
      g_master_eml: g_master_eml,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1MyUpdateApi(
  data: PostV1MyUpdateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/my/update`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1MyUpdatePwdApi(
  data: PostV1MyUpdatePwdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/my/update-pwd`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1MyUpdateTelNoApi(
  data: PostV1MyUpdateTelNoApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/my/update-telno`, data);
  } catch (err: any) {
    return err?.response;
  }
}
