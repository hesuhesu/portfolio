import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import {
  MainpageMemo,
  PostMainpageCalendarApiForm,
} from '../../page/dashboard/interface';

const url = 'api/mainpage';

export async function postMainpageCalendarApi(
  data: PostMainpageCalendarApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/calendar`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export type GetMainpageMemoParams = {
  franchiseId: number;
  startDate: string;
  endDate: string;
};

export async function getMainpageMemoApi(
  params: GetMainpageMemoParams,
): Promise<DefaultResType<MainpageMemo[]>> {
  try {
    return await baseApi.get(`${url}/memo`, { params });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getMainpageMemoDetailApi(
  memoId: number,
): Promise<DefaultResType<MainpageMemo>> {
  try {
    return await baseApi.get(`${url}/memo/detail`, { params: { memoId } });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postMainpageMemoCheckApi(
  memoId: number,
): Promise<DefaultResType<MainpageMemo>> {
  try {
    return await baseApi.post(`${url}/memo/check`, null, {
      params: { memoId },
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postMainpageMemoUncheckApi(
  memoId: number,
): Promise<DefaultResType<MainpageMemo>> {
  try {
    return await baseApi.post(`${url}/memo/uncheck`, null, {
      params: { memoId },
    });
  } catch (err: any) {
    throw err?.response;
  }
}
