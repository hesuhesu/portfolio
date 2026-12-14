import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  FranchiseForm,
  FranchiseUserForm,
  GetPointCashExchangeSearchForm,
  PostFranchiseFranchiseIdAligoApiForm,
  PostFranchiseFranchiseIdSttKeyApiForm,
  PostFranchiseStatementApiForm,
  PostFranchiseUserApiForm,
  PutFranchiseFranchiseIdBarobill,
} from '../../page/franchise/interface/main';

const url = 'api/franchise';

export async function getFranchiseFranchiseIdApi(
  franchiseId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${franchiseId}`, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function getFranchiseFranchiseIdBarobillApi(
  franchiseId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${franchiseId}/barobill`, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function getFranchiseApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function getFranchiseApi2(
  param: {
    showDisabled?: boolean;
  } = {},
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, { params: param });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getFranchiseUserIdFranchiseApi(
  userId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${userId}/franchise`, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function getFranchiseFranchiseIdUsersApi(
  franchiseId: number,
  limit: number,
  pageNo: number,
  isDeleted: boolean | null,
  sortBy?: string | null,
  sortDir?: 'asc' | 'desc' | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${franchiseId}/users`, {
      params: {
        limit,
        pageNo,
        isDeleted,
        ...(sortBy && sortDir ? { sortBy, sortDir } : {}),
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getFranchiseFranchiseIdAllUsersApi(
  franchiseId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${franchiseId}/allUsers`, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function getFranchiseContractApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/contract`, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function getFranchisePointCashExchangeApi(
  params: GetPointCashExchangeSearchForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `${url}/${params.franchiseId}/point-cash-exchanges`,
      {
        params: { year: params.year, month: params.month },
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}

export async function getFranchisePointCashExchangeExcelApi(
  params: GetPointCashExchangeSearchForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `${url}/${params.franchiseId}/point-cash-exchanges/excel`,
      {
        params: { year: params.year, month: params.month },
        responseType: 'blob',
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}

export async function postFranchiseApi(
  data: FranchiseForm,
): Promise<DefaultResType> {
  try {
    const payload = {
      ...data,
      franchiseTel: Array.isArray(data.franchiseTel)
        ? data.franchiseTel.length > 0
          ? data.franchiseTel.join('|')
          : '' // ✅ 빈 배열이면 빈 문자열로 변환
        : (data.franchiseTel ?? ''),
    };
    return await baseApi.post(url, payload);
  } catch (err: any) {
    return err?.response;
  }
}

export async function putFranchiseFranchiseIdApi(
  data: FranchiseForm,
): Promise<DefaultResType> {
  try {
    const payload = {
      ...data,
      franchiseTel: Array.isArray(data.franchiseTel)
        ? data.franchiseTel.length > 0
          ? data.franchiseTel.join('|')
          : '' // ✅ 빈 배열이면 빈 문자열로 변환
        : (data.franchiseTel ?? ''),
    };
    return await baseApi.put(`${url}/${data.franchiseId}`, payload);
  } catch (err: any) {
    return err?.response;
  }
}

export async function putFranchiseFranchiseIdStatusApi(
  franchiseId: number,
  isDeleted: boolean,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${franchiseId}/status`, null, {
      params: { isDeleted },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function putFranchiseFranchiseIdBarobillApi(
  data: PutFranchiseFranchiseIdBarobill,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${data?.franchiseId}/barobill`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function putFranchiseUsersUserIdApi(
  data: FranchiseUserForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/users/${data.userId}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function putFranchiseUsersUserIdStatusApi(
  userId: number,
  isDeleted: boolean,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/users/${userId}/status`, null, {
      params: { isDeleted },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postFranchiseUserApi(
  data: PostFranchiseUserApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/user`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postFranchiseUserMainApi(data: {
  userId: number;
  franchiseId: number;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/user/main`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function getFranchiseBankCodeApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/bankCode`);
  } catch (err: any) {
    return err?.response;
  }
}

export async function getFranchiseStatement(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/statement`);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postFranchiseStatement(
  data: PostFranchiseStatementApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/statement`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postFranchiseFranchiseIdAligoApi(
  data: PostFranchiseFranchiseIdAligoApiForm,
) {
  try {
    return await baseApi.post(`${url}/${data.franchiseId}/aligo`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function getFranchiseFranchiseIdAligoApi(
  franchiseId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${franchiseId}/aligo`);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postFranchiseFranchiseIdSttKeyApi(
  data: PostFranchiseFranchiseIdSttKeyApiForm,
) {
  try {
    return await baseApi.post(`${url}/${data.franchiseId}/stt-key`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function getFranchiseFranchiseIdSttKeyApi(
  franchiseId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${franchiseId}/stt-key`);
  } catch (err: any) {
    return err?.response;
  }
}
