import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { PostCustomerCustomerHearingAidApiForm } from '../../page/customer/detail/left/default/interface';
import {
  GetCustomerApiForm,
  PostCustomerExcelApiForm,
} from '../../page/customer/management/interface/index';
import {
  GetCustomerChargeFranchiseIdApiForm,
  PostCustomerCustomerHearingAidCustomerHearingAidIdApiForm,
  PostCustomerFileCustomerIdFileTypeApiForm,
} from '../../page/customer/register/left/interface';

const url = 'api/customer';

// Delete
export async function deleteCustomerCustomerIdApi( // 고객 삭제
  customerId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/${customerId}`, {
      data: { customerId: customerId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function deleteCustomerFileCustomerFileIdApi( // 고객 첨부파일 삭제
  customerFileId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/file/${customerFileId}`, {
      data: { customerFileId: customerFileId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function deleteCustomerProfilePhotoCustomerIdApi( // 고객 프로필 삭제
  customerId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/profilePhoto/${customerId}`, {
      data: { customerId: customerId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// Get
export async function getCustomerApi( // 고객 목록 검색
  data: GetCustomerApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getCustomerCustomerIdApi( // 고객 상세 조회
  customerId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${customerId}`, {
      params: { customerId: customerId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getCustomerChargeFranchiseIdApi( // 담당자 list 조회
  data: GetCustomerChargeFranchiseIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/charge/${data?.franchiseId}`, {
      params: { limit: data?.limit, pageNo: data?.pageNo },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// Post
export async function postCustomerApi(data: any): Promise<DefaultResType> {
  // 고객 등록
  try {
    return await baseApi.post(url, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postCustomerCustomerIdApi( // 고객 수정
  data: any,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/${data?.customerId}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postCustomerProfilePhotoCustomerIdApi( // 고객 프로필 사진 등록 / 수정
  customerId: number | null,
  file: File | null | undefined | Blob,
): Promise<DefaultResType> {
  try {
    if (file !== null && file !== undefined) {
      const formData = new FormData();
      if (file !== null && file !== undefined) {
        formData.append('file', file);
      }
      return await baseApi.post(`${url}/profilePhoto/${customerId}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
    }
    return await baseApi.post(`${url}/profilePhoto/${customerId}`, null, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postCustomerExcelApi( // 고객 목록 엑셀 다운로드
  data: PostCustomerExcelApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/excel`, data, { responseType: 'blob' });
  } catch (err: any) {
    return err?.response;
  }
}

export async function deleteCustomerCustomerHearingAidCustomerHearingAidIdApi( // 고객 보청기 삭제
  customerHearingAidId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(
      `${url}/customerHearingAid/${customerHearingAidId}`,
      {
        data: { customerHearingAidId: customerHearingAidId },
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}

export async function postCustomerCustomerHearingAidApi( // 고객 보청기 등록
  data: PostCustomerCustomerHearingAidApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/customerHearingAid`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postCustomerFileCustomerIdFileTypeApi( // 고객 첨부파일 등록
  data: PostCustomerFileCustomerIdFileTypeApiForm,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    if (data?.files) {
      data.files.forEach((file) => {
        formData.append('files', file);
      });
    }
    return await baseApi.post(
      `${url}/file/${data.customerId}/${data.fileType}`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}

export async function postCustomerCustomerHearingAidCustomerHearingAidIdApi( // 고객 보청기 수정(상태변경 포함)
  data: PostCustomerCustomerHearingAidCustomerHearingAidIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${url}/customerHearingAid/${data.customerHearingAidId}`,
      data,
    );
  } catch (err: any) {
    return err?.response;
  }
}

export async function postCustomerSignCustomerIdApi(
  customerId: number,
  file: File,
  agreements?: {
    requireAgree?: 'Y' | 'N';
    optional1Agree?: 'Y' | 'N';
    optional2Agree?: 'Y' | 'N';
  },
): Promise<DefaultResType> {
  // 고객 서명 파일 저장 (+ 동의 선택 스냅샷)
  try {
    const formData = new FormData();
    if (file) {
      formData.append('file', file);
    }
    formData.append('requireAgree', agreements?.requireAgree ?? 'Y');
    formData.append('optional1Agree', agreements?.optional1Agree ?? 'N');
    formData.append('optional2Agree', agreements?.optional2Agree ?? 'N');
    return await baseApi.post(`${url}/sign/${customerId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/** 선택동의(optional1/2)만 수정 — 서명·필수동의 유지 */
export async function patchCustomerTermsOptionalApi(
  customerId: number,
  data: {
    optional1Agree: 'Y' | 'N';
    optional2Agree: 'Y' | 'N';
  },
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(
      `${url}/termsAgreement/${customerId}/optional`,
      data,
    );
  } catch (err: any) {
    return err?.response;
  }
}

export interface PostCustomerCustomerIdMemoApiBody {
  franchiseId: number;
  /** YYYY-MM-DD */
  date: string;
  memo: string;
}

export async function postCustomerCustomerIdMemoApi(
  customerId: number,
  data: PostCustomerCustomerIdMemoApiBody,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/${customerId}/memo`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export interface PatchCustomerMemoApiBody {
  memoId: number;
  franchiseId: number;
  /** YYYY-MM-DD */
  date: string;
  memo: string;
}

export async function patchCustomerMemoApi(
  data: PatchCustomerMemoApiBody,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/memo`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export interface DeleteCustomerMemoApiBody {
  memoId: number;
}

export async function deleteCustomerMemoApi(
  data: DeleteCustomerMemoApiBody,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/memo`, { data });
  } catch (err: any) {
    return err?.response;
  }
}

export interface PostCustomerCopyApiBody {
  customerId: number;
  franchiseId: number;
}

export async function postCustomerCopyApi(
  data: PostCustomerCopyApiBody,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/copy`, data);
  } catch (err: any) {
    return err?.response;
  }
}
