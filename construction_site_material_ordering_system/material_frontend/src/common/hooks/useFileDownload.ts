import { useMutation } from '@tanstack/react-query';
import {
  getMaterialExcelListApi,
  getMaterialExcelTemplateApi,
  getMaterialManualApi,
  getMaterialRequestExcelListApi,
} from '../../api/material';
import { getPurchaseExcelListApi } from '../../api/purchase';
import {
  getSearchFailExcelDownloadApi,
  getSearchFailExcelDownloadSiteApi,
} from '../../api/search-fail';
import { useModal } from './useModal';

/**
 * @description : 파일 다운로드 훅
 * @param api : 호출할 API 이름
 * @param depth : 모달 깊이
 * @param name : 다운로드 파일 이름
 * @param format : 다운로드 파일 형식 (xlsx, xls, csv)
 * @returns useMutation 훅
 */

/*
1. 사용법

const { mutate: excelDownload } = useExcelDownload({
  apiName: 'getStudentExcelApi',
  depth: 2,
  name: '학생_목록',
  format: 'xlsx',
});

excelDownload(searchParams);
*  */

type ApiFn<T = unknown> = (data?: T) => Promise<any>;

export const apiMap: Record<string, ApiFn<any>> = {
  getMaterialManualApi,
  getMaterialExcelTemplateApi,
  getMaterialExcelListApi,
  getPurchaseExcelListApi,
  getMaterialRequestExcelListApi,
  getSearchFailExcelDownloadApi,
  getSearchFailExcelDownloadSiteApi,
};

type FileFormat = 'xlsx' | 'xls' | 'csv' | 'pdf';

const FILE_CONFIG: Record<FileFormat, { mime: string; extension: string }> = {
  xlsx: {
    mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    extension: 'xlsx',
  },
  xls: {
    mime: 'application/vnd.ms-excel',
    extension: 'xls',
  },
  csv: {
    mime: 'text/csv;charset=utf-8;',
    extension: 'csv',
  },
  pdf: {
    mime: 'application/pdf',
    extension: 'pdf',
  },
};

const uint8ToArrayBuffer = (u8: Uint8Array): ArrayBuffer => {
  const buffer = new ArrayBuffer(u8.byteLength);
  new Uint8Array(buffer).set(u8);
  return buffer;
};

const base64ToBlob = (base64: string, mime: string) => {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);

  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  // ✅ Uint8Array → ArrayBuffer 명시 변환
  const buffer = uint8ToArrayBuffer(bytes);

  return new Blob([buffer], { type: mime });
};

const createBlobFromResponse = (data: unknown, mime: string): Blob => {
  if (data instanceof Blob) {
    return data;
  }

  if (data instanceof ArrayBuffer) {
    return new Blob([data], { type: mime });
  }

  if (data instanceof Uint8Array) {
    return new Blob([uint8ToArrayBuffer(data)], { type: mime });
  }

  if (typeof data === 'string') {
    const pureBase64 = data.includes(',') ? data.split(',')[1] : data;

    return base64ToBlob(pureBase64, mime);
  }

  throw new Error('Unsupported file response type');
};

export const useFileDownload = ({
  api,
  depth = 2,
  name = '엑셀_파일',
  format = 'xlsx',
}: {
  api: keyof typeof apiMap;
  depth?: number;
  name: string;
  format?: FileFormat;
}) => {
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: (data: any) => {
      const apiFn = apiMap[api] as (arg: unknown) => any;
      if (!apiFn) throw new Error(`API ${api} not found`);
      return apiFn(data);
    },
    onSuccess: (res: any) => {
      if (res?.status === 200) {
        const config = FILE_CONFIG[format];

        let blob: Blob;
        try {
          blob = createBlobFromResponse(res.data, config.mime);
        } catch {
          handleModal({
            isOpen: true,
            title: '❗️파일 변환 오류',
            contents: '파일 변환에 실패했습니다.',
            type: 'alert',
            depth,
          });
          return;
        }

        const blobUrl = window.URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = blobUrl;
        link.download = `${name}.${config.extension}`;
        document.body.appendChild(link);
        link.click();

        document.body.removeChild(link);
        window.URL.revokeObjectURL(blobUrl);

        handleModal({
          isOpen: true,
          contents: '다운로드가 완료되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }

      if (res?.status === 204) {
        handleModal({
          isOpen: true,
          title: '❗️데이터 오류',
          contents: '설정한 기간 내 데이터가 없습니다.',
          type: 'alert',
          depth,
        });
        return;
      }

      handleModal({
        isOpen: true,
        title: '❗️시스템 오류',
        contents: '시스템 오류가 발생했습니다.',
        type: 'alert',
        depth,
      });
    },

    onError: async (error: any) => {
      if (error.response?.data instanceof Blob) {
        try {
          const text = await error.response.data.text();
          const json = JSON.parse(text);

          handleModal({
            isOpen: true,
            contents: json.message,
            type: 'alert',
            depth,
          });
          return;
        } catch {
          // JSON 파싱 실패 시 fallback
        }
      }

      handleModal({
        isOpen: true,
        contents: '시스템 오류가 발생했습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
