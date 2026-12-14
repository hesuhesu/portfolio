import {
  DeleteDeclarationApiForm,
  GetDeclarationApiForm,
  PostDeclarationUploadApiForm,
} from '../interfaces/수입신고';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { serializeSearchFieldParam } from '../common/utils/searchField';

/**
 * 수입신고 엑셀 업로드
 * POST /api/declaration/upload
 */
export async function postDeclarationUploadApi(
  data?: PostDeclarationUploadApiForm,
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

    return await baseApi.post(`/api/declaration/upload`, formData, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 수입신고 목록 조회
 * GET /api/declaration
 */
export async function getDeclarationApi(
  data?: GetDeclarationApiForm,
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

    return await baseApi.get(`/api/declaration`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 수입신고 행 삭제
 * DELETE /api/declaration
 */
export async function deleteDeclarationApi(
  data?: DeleteDeclarationApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.delete(`/api/declaration`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}
