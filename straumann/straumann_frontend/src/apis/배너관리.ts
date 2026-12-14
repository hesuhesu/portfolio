import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

/**
 * 배너 목록 조회
 * GET /api/banner
 */
export async function getBannerApi(
  data?: GetBannerApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/banner`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 배너 등록
 * POST /api/banner
 */
export async function postBannerApi(
  data: PostBannerApiForm,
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

    return await baseApi.post(`/api/banner`, formData, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 배너 수정
 * PATCH /api/banner
 */
export async function patchBannerApi(
  data?: PatchBannerApiForm,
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

    return await baseApi.patch(`/api/banner?id=${data?.id}`, formData, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 배너 삭제
 * DELETE /api/banner
 */
export async function deleteBannerApi(
  data?: DeleteBannerApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data,
    };

    return await baseApi.delete(`/api/banner`, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

import {
  DeleteBannerApiForm,
  GetBannerApiForm,
  PatchBannerApiForm,
  PostBannerApiForm,
} from '../interfaces/배너관리';
