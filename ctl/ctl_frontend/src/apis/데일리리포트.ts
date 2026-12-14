import {
  GetDailyApiForm,
  PostDailyUploadApiForm,
  PostDailyUploadPreviewApiForm,
} from '../interfaces/데일리리포트';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { serializeSearchFieldParam } from '../common/utils/searchField';

/**
 * 데일리 리포트 업로드
 * POST /api/daily/upload
 */
export async function postDailyUploadApi(
  data?: PostDailyUploadApiForm,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    Object.entries(data || {}).forEach(([k, v]) => {
      if (Array.isArray(v)) {
        v.forEach((val) => {
          if (
            typeof val === 'object' &&
            !(val instanceof File) &&
            !(val instanceof Blob)
          ) {
            formData.append(k, JSON.stringify(val));
          } else {
            formData.append(k, val as any);
          }
        });
      } else if (v !== undefined && v !== null) {
        if (
          typeof v === 'object' &&
          !(v instanceof File) &&
          !(v instanceof Blob)
        ) {
          formData.append(k, JSON.stringify(v));
        } else {
          formData.append(k, v as any);
        }
      }
    });

    const queryConfig = {
      headers: { 'Content-Type': 'multipart/form-data' },
    };

    return await baseApi.post(`/api/daily/upload`, formData, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 데일리 리포트 업로드 미리보기
 * POST /api/daily/upload/preview
 */
export async function postDailyUploadPreviewApi(
  data?: PostDailyUploadPreviewApiForm,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    Object.entries(data || {}).forEach(([k, v]) => {
      if (Array.isArray(v)) {
        v.forEach((val) => {
          if (
            typeof val === 'object' &&
            !(val instanceof File) &&
            !(val instanceof Blob)
          ) {
            formData.append(k, JSON.stringify(val));
          } else {
            formData.append(k, val as any);
          }
        });
      } else if (v !== undefined && v !== null) {
        if (
          typeof v === 'object' &&
          !(v instanceof File) &&
          !(v instanceof Blob)
        ) {
          formData.append(k, JSON.stringify(v));
        } else {
          formData.append(k, v as any);
        }
      }
    });

    const queryConfig = {
      headers: { 'Content-Type': 'multipart/form-data' },
    };

    return await baseApi.post(`/api/daily/upload/preview`, formData, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 데일리 리포트 목록 조회
 * GET /api/daily
 */
export async function getDailyApi(
  data?: GetDailyApiForm,
): Promise<DefaultResType> {
  try {
    const { searchField, ...rest } = data ?? {};
    const searchFieldParam = serializeSearchFieldParam(searchField);

    const queryConfig = {
      params: {
        ...rest,
        ...(searchFieldParam ? { searchField: searchFieldParam } : {}),
      },
    };

    return await baseApi.get(`/api/daily`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}
