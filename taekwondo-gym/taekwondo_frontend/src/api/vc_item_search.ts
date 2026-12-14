import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

const url = 'api/v1/vc/public';

//
export async function getV1VcPublicAchievementUuidApi(uuid: string): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/achievement/${uuid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 배지 첨부파일 조회용
export async function getV1VcPublicAttachedViewUuidApi(uuid: string): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/attached/view/${uuid}`);
  } catch (err: any) {
    return err?.response;
  }
}

//
export async function getV1VcPublicIssuerUuidApi(uuid: string): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/issuer/${uuid}`);
  } catch (err: any) {
    return err?.response;
  }
}

//
export async function getV1VcPublicJwkpi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/jwk`);
  } catch (err: any) {
    return err?.response;
  }
}

// vc
export async function getV1VcPublicVcUuidApi(uuid: string): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/vc/${uuid}`);
  } catch (err: any) {
    return err?.response;
  }
}
