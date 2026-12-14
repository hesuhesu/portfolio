import {
  DeleteCompanyCompanyIdTemplatesIdApiForm,
  DeleteCompanyCompanyIdTemplatesOcrColumnsOcrColumnIdApiForm,
  GetCompanyCompanyIdTemplatesApiForm,
  GetCompanyCompanyIdTemplatesIdApiForm,
  GetCompanyCompanyIdTemplatesTemplateIdOcrColumnNamesApiForm,
  GetTemplatesOcrColumnNamesByDocumentTypeApiForm,
  GetTemplatesTypeCountsApiForm,
  PostCompanyCompanyIdTemplatesApiForm,
  PostCompanyCompanyIdTemplatesOcrColumnsApiForm,
  PutCompanyCompanyIdTemplatesApiForm,
  PutCompanyCompanyIdTemplatesOcrColumnsApiForm,
  PutCompanyCompanyIdTemplatesOcrColumnsReorderApiForm,
} from '../interfaces/템플릿관리';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

/**
 * 템플릿 목록 조회
 * GET /api/company/{companyId}/templates
 */
export async function getCompanyCompanyIdTemplatesApi(
  data?: GetCompanyCompanyIdTemplatesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/company/${data?.companyId}/templates`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 템플릿 기본정보 수정
 * PUT /api/company/{companyId}/templates
 */
export async function putCompanyCompanyIdTemplatesApi(
  data?: PutCompanyCompanyIdTemplatesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.put(
      `/api/company/${data?.companyId}/templates`,
      data,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 템플릿 기본정보 등록
 * POST /api/company/{companyId}/templates
 */
export async function postCompanyCompanyIdTemplatesApi(
  data?: PostCompanyCompanyIdTemplatesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(
      `/api/company/${data?.companyId}/templates`,
      data,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * OCR 컬럼 단일 수정
 * PUT /api/company/{companyId}/templates/ocr-columns
 */
export async function putCompanyCompanyIdTemplatesOcrColumnsApi(
  data?: PutCompanyCompanyIdTemplatesOcrColumnsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.put(
      `/api/company/${data?.companyId}/templates/ocr-columns`,
      data,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * OCR 컬럼 단일 추가
 * POST /api/company/{companyId}/templates/ocr-columns
 */
export async function postCompanyCompanyIdTemplatesOcrColumnsApi(
  data?: PostCompanyCompanyIdTemplatesOcrColumnsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(
      `/api/company/${data?.companyId}/templates/ocr-columns`,
      data,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * OCR 컬럼 순서 변경
 * PUT /api/company/{companyId}/templates/ocr-columns/reorder
 */
export async function putCompanyCompanyIdTemplatesOcrColumnsReorderApi(
  data?: PutCompanyCompanyIdTemplatesOcrColumnsReorderApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.put(
      `/api/company/${data?.companyId}/templates/ocr-columns/reorder`,
      data,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 문서유형별 템플릿 총 개수 조회
 * GET /api/templates/type-counts
 */
export async function getTemplatesTypeCountsApi(
  data?: GetTemplatesTypeCountsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/templates/type-counts`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 문서유형별 OCR 컬럼명 목록 조회
 * GET /api/templates/ocr-column-names/by-document-type
 */
export async function getTemplatesOcrColumnNamesByDocumentTypeApi(
  data?: GetTemplatesOcrColumnNamesByDocumentTypeApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(
      `/api/templates/ocr-column-names/by-document-type`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 템플릿별 OCR 컬럼명 허용 목록 조회
 * GET /api/company/{companyId}/templates/{templateId}/ocr-column-names
 */
export async function getCompanyCompanyIdTemplatesTemplateIdOcrColumnNamesApi(
  data?: GetCompanyCompanyIdTemplatesTemplateIdOcrColumnNamesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(
      `/api/company/${data?.companyId}/templates/${data?.templateId}/ocr-column-names`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 템플릿 상세 조회
 * GET /api/company/{companyId}/templates/{id}
 */
export async function getCompanyCompanyIdTemplatesIdApi(
  data?: GetCompanyCompanyIdTemplatesIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(
      `/api/company/${data?.companyId}/templates/${data?.id}`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 템플릿 삭제
 * DELETE /api/company/{companyId}/templates/{id}
 */
export async function deleteCompanyCompanyIdTemplatesIdApi(
  data?: DeleteCompanyCompanyIdTemplatesIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.delete(
      `/api/company/${data?.companyId}/templates/${data?.id}`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * OCR 컬럼 단일 삭제
 * DELETE /api/company/{companyId}/templates/ocr-columns/{ocrColumnId}
 */
export async function deleteCompanyCompanyIdTemplatesOcrColumnsOcrColumnIdApi(
  data?: DeleteCompanyCompanyIdTemplatesOcrColumnsOcrColumnIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.delete(
      `/api/company/${data?.companyId}/templates/ocr-columns/${data?.ocrColumnId}`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}
