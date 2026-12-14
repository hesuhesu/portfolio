import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { PostV1CommonSendKakaoApiForm } from '../interface/common';

const url = 'api/v1/common';

// get

export async function getV1CommonGymBdgTmpViewApi(
  gym_id: string,
  bdg_nm: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/gym-bdg-tmp-view`, {
      params: { gym_id: gym_id, bdg_nm: bdg_nm },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getV1CommonGymStudentExcelFileApi(): Promise<
  import('axios').AxiosResponse<Blob>
> {
  return await baseApi.get(`${url}/gym-student-excel-file`, {
    responseType: 'blob',
  });
}

export async function getV1CommonNationCodeApi(): Promise<any> {
  try {
    return await baseApi.get(`${url}/nation_code`);
  } catch (err: any) {
    return err?.response;
  }
}

// post

export async function postV1CommonSendEmailApi(
  eml_to: string,
  eml_se: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/send-email`, {
      eml_to: eml_to,
      eml_se: eml_se,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1CommonSendEmailVerifApi(
  eml_to: string,
  eml_cert_cd: string,
  eml_se: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/send-email-verif`, {
      eml_to: eml_to,
      eml_cert_cd: eml_cert_cd,
      eml_se: eml_se,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1CommonSendSmsApi({sms_to, sms_se,sms_cert_cd, sms_msg} : {
  sms_to: string,
  sms_se: string,
  sms_cert_cd?: string,
  sms_msg?: string
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/send-sms`, {
      sms_to: sms_to,
      sms_se: sms_se,
      sms_cert_cd: sms_cert_cd,
      sms_msg: sms_msg,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1CommonSendSmsVerifApi(
  sms_to: string,
  sms_cert_cd: string,
  sms_se: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/send-sms-verif`, {
      sms_to: sms_to,
      sms_cert_cd: sms_cert_cd,
      sms_se: sms_se,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1CommonSendKakaoApi(
  data: PostV1CommonSendKakaoApiForm
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/send-kakao`, data);
  } catch (err: any) {
    return err?.response;
  }
}
