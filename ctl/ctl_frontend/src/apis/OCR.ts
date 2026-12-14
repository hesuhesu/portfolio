import {
  GetOcrCompaniesApiForm,
  GetOcrTemplatesApiForm,
  GetOcrUploadsApiForm,
  GetOcrUploadsDetailApiForm,
  PostOcrApiForm,
  PostOcrUploadApiForm,
} from '../interfaces/OCR';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { serializeSearchFieldParam } from '../common/utils/searchField';

/**
 * 선적 서류 OCR 추출
 * POST /api/ocr
 */
export async function postOcrApi(
  data?: PostOcrApiForm,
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

    return await baseApi.post(`/api/ocr`, formData, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 선적 서류 파일 업로드
 * POST /api/ocr/upload
 */
export async function postOcrUploadApi(
  data?: PostOcrUploadApiForm,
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

    return await baseApi.post(`/api/ocr/upload`, formData, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 선적 서류 업로드 목록 조회
 * GET /api/ocr/uploads
 */
export async function getOcrUploadsApi(
  data?: GetOcrUploadsApiForm,
): Promise<DefaultResType> {
  try {
    const { searchField, ...rest } = data ?? {};
    const searchFieldParam = serializeSearchFieldParam(searchField);
    const queryConfig = {
      params: data
        ? {
            ...rest,
            ...(searchFieldParam ? { searchField: searchFieldParam } : {}),
          }
        : undefined,
    };

    return await baseApi.get(`/api/ocr/uploads`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 선적 서류 상세 조회
 * GET /api/ocr/uploads/detail
 */
export async function getOcrUploadsDetailApi(
  data?: GetOcrUploadsDetailApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/ocr/uploads/detail`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 선적서류 OCR — 템플릿 목록 조회
 * GET /api/ocr/templates
 */
export async function getOcrTemplatesApi(
  data?: GetOcrTemplatesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/ocr/templates`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 선적서류 OCR — 업체 목록 조회
 * GET /api/ocr/companies
 */
export async function getOcrCompaniesApi(
  data?: GetOcrCompaniesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/ocr/companies`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}
