import {
  CustomerMiddleCardOwnedHearingAidInfoType,
  CustomerMiddleConsultationType,
} from '../../page/customer/detail/middle/interface';
import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';

const url = 'api/consultation';

/** 상담 수정 API(UpdateConsultationReq)용 본문 — 폼 전용 필드 제외 */
function buildUpdateConsultationReq(data: CustomerMiddleConsultationType) {
  return {
    consultationId: data.consultationId,
    consultationDate: data.consultationDate,
    hearingAidInfoId: data.hearingAidInfoId ?? '',
    type1: data.type1,
    type2: data.type2,
    title: data.title ?? '',
    complain: data.complain,
    action: data.action,
    record: data.record,
    plan: data.plan,
    transcript: data.transcript ?? '',
    isSkipSend: data.isSkipSend ?? false,
  };
}

/** 상담 등록 API(InsertConsultationReq)용 본문 — 폼 전용 필드 제외 */
function buildInsertConsultationReq(data: CustomerMiddleConsultationType) {
  return {
    customerId: data.customerId,
    managerId: data.managerId,
    franchiseId: data.franchiseId,
    consultationDate: data.consultationDate,
    hearingAidInfoId: data.hearingAidInfoId ?? '',
    type1: data.type1,
    type2: data.type2,
    title: data.title ?? '',
    complain: data.complain,
    action: data.action,
    record: data.record,
    plan: data.plan,
    audiogram: data.audiogram,
    transcript: data.transcript ?? '',
    franchiseName: data.franchiseName,
    managerName: data.managerName,
    isSkipSend: data.isSkipSend ?? false,
  };
}

function appendMultipartFile(
  formData: FormData,
  fieldName: string,
  file: File | Blob,
  fallbackName: string,
) {
  if (file instanceof File) {
    formData.append(fieldName, file, file.name);
    return;
  }
  formData.append(fieldName, file, fallbackName);
}

export async function postCustomerMiddleConsultationApi(
  data: CustomerMiddleConsultationType,
): Promise<DefaultResType> {
  try {
    const consultationFile = data.consultationFile;
    const audiogramImageFile = data.audiogramImageFile;
    const req = buildInsertConsultationReq(data);

    const hasConsultationFile =
      consultationFile instanceof File || consultationFile instanceof Blob;
    const hasAudiogramImage =
      audiogramImageFile instanceof File || audiogramImageFile instanceof Blob;

    // 현장녹음/첨부파일이 있으면 multipart 등록 API로 음성·이미지를 GCS에 저장한다.
    if (hasConsultationFile || hasAudiogramImage) {
      const formData = new FormData();
      formData.append(
        'req',
        new Blob([JSON.stringify(req)], { type: 'application/json' }),
      );
      if (hasConsultationFile && consultationFile) {
        appendMultipartFile(
          formData,
          'file',
          consultationFile,
          'consultation-audio.wav',
        );
      }
      if (hasAudiogramImage && audiogramImageFile) {
        appendMultipartFile(
          formData,
          'audiogramImage',
          audiogramImageFile,
          'audiogram.png',
        );
      }
      return await baseApi.post(`${url}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    }

    return await baseApi.post(`${url}`, req);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function putCustomerMiddleConsultationApi(
  data: CustomerMiddleConsultationType,
): Promise<DefaultResType> {
  try {
    const consultationFile = data.consultationFile;
    const audiogramImageFile = data.audiogramImageFile;
    const req = buildUpdateConsultationReq(data);

    const hasConsultationFile =
      consultationFile instanceof File || consultationFile instanceof Blob;
    const hasAudiogramImage =
      audiogramImageFile instanceof File || audiogramImageFile instanceof Blob;

    // 현장녹음/첨부파일이 있으면 multipart 수정 API로 음성·이미지를 GCS에 저장한다.
    if (hasConsultationFile || hasAudiogramImage) {
      const formData = new FormData();
      formData.append(
        'req',
        new Blob([JSON.stringify(req)], { type: 'application/json' }),
      );
      if (hasConsultationFile && consultationFile) {
        appendMultipartFile(
          formData,
          'file',
          consultationFile,
          'consultation-audio.wav',
        );
      }
      if (hasAudiogramImage && audiogramImageFile) {
        appendMultipartFile(
          formData,
          'audiogramImage',
          audiogramImageFile,
          'audiogram.png',
        );
      }
      return await baseApi.put(`${url}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    }

    return await baseApi.put(`${url}`, req);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function deleteCustomerMiddleConsultationApi(
  data: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/${data}`);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getCustomerMiddleConsultationOwnedHearingAidApi(
  data: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/ownedHearingAid`, {
      params: { customerId: data },
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postCustomerMiddleConsultationOwnedHearingAidApi(
  data: CustomerMiddleCardOwnedHearingAidInfoType,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/ownedHearingAid`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postConsultationReportPreviewApi(data: {
  complain?: string | null;
  action?: string | null;
  record?: string | null;
  plan?: string | null;
  transcript?: string | null;
  audiogram?: unknown;
  franchiseName?: string | null;
  managerName?: string | null;
  llmProvider?: 'gemini' | 'openai' | 'claude';
}): Promise<DefaultResType<string>> {
  try {
    return await baseApi.post(`${url}/report/preview`, data);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postConsultationReportSlackApi(data: {
  franchiseId: number;
  reportText: string;
  audiogramImageFile?: File | Blob | null;
}): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    formData.append('franchiseId', String(data.franchiseId));
    formData.append('reportText', data.reportText);
    if (data.audiogramImageFile instanceof File) {
      formData.append(
        'audiogramImage',
        data.audiogramImageFile,
        data.audiogramImageFile.name,
      );
    } else if (data.audiogramImageFile instanceof Blob) {
      formData.append(
        'audiogramImage',
        data.audiogramImageFile,
        'audiogram.png',
      );
    }
    return await baseApi.post(`${url}/report/slack`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  } catch (err: any) {
    throw err?.response;
  }
}
