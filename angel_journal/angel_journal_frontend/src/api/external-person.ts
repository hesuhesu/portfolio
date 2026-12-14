import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetExternalPersonApiForm,
  PatchExternalPersonApiForm,
  PatchExternalPersonOidHealthApiForm,
  PostExternalPersonApiForm,
} from '../interface/external-person';

const url = '/api/external-person';

// 외부학생/외부인 목록 조회
export async function getExternalPersonApi(
  data: GetExternalPersonApiForm,
): Promise<DefaultResType> {
  try {
    const params: Record<string, string | number> = {
      schoolOid: data.schoolOid!,
      schoolSub: data.schoolSub,
    };
    if (data.type) params.type = data.type;
    if (data.year) params.year = data.year;
    if (data.target) params.target = data.target;
    if (data.name) params.name = data.name;
    if (data.state) params.state = data.state;
    return await baseApi.get(url, { params });
  } catch (err: any) {
    return err?.response;
  }
}

export async function patchExternalPersonApi(
  data: PatchExternalPersonApiForm[],
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(url, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function deleteExternalPersonApi(body: {
  externalPersonOid: number[];
  schoolOid: number;
}): Promise<DefaultResType> {
  try {
    return await baseApi.delete(url, { data: body });
  } catch (err: any) {
    return err?.response;
  }
}

// 외부학생/기타외부인 건강상태/주의사항 수정
export async function patchExternalPersonOidHealthApi(
  data: PatchExternalPersonOidHealthApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/${data.oid}/health`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 외부인 등록
export async function postExternalPersonApi(
  data: PostExternalPersonApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 외부인 다중 등록
export async function postExternalPersonAllApi(
  data: PostExternalPersonApiForm[],
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/list`, { list: data });
  } catch (err: any) {
    return err?.response;
  }
}

// 삭제 체크
export async function postExternalPersonRemoveCheckApi(
  oid: number[],
): Promise<DefaultResType> {
  try {
    // const params = new URLSearchParams();
    // studentOid.forEach((id) => params.append('studentOid', String(id)));

    return await baseApi.post(`${url}/remove-check`, {
      studentOid: oid,
    });
  } catch (err: any) {
    return err?.response;
  }
}
