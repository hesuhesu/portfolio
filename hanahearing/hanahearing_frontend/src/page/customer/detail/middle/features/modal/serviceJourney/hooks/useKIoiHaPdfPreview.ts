import { useCallback, useEffect, useState } from 'react';
import dayjs from 'dayjs';
import * as pdfjsLib from 'pdfjs-dist';
import {
  getCustomerKIoiHaApi,
  getCustomerKIoiHaPdfApi,
  putCustomerKIoiHaApi,
  type CustomerKIoiHaPayload,
  type CustomerKIoiHaResult,
} from '../../../../../../../../api/customer/kIoiHa';
import generateFile from '../../../../../../../../common/utils/generateFile';

type UseKIoiHaPdfPreviewReturn = {
  isPreparing: boolean;
  previewUrl: string;
  errorMessage: string;
  preparePreview: () => Promise<void>;
  downloadPdf: () => void;
};

let isPdfWorkerReady = false;

// PDF.js 워커를 한 번만 초기화한다.
function ensurePdfWorker(): void {
  if (isPdfWorkerReady) {
    return;
  }
  if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
      'pdfjs-dist/build/pdf.worker.mjs',
      import.meta.url,
    ).toString();
  }
  isPdfWorkerReady = true;
}

// PDF 첫 페이지를 img 태그용 PNG 데이터 URL로 변환한다.
async function toPreviewImageDataUrl(pdfBlob: Blob): Promise<string> {
  ensurePdfWorker();
  const pdfBuffer = await pdfBlob.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(pdfBuffer),
    verbosity: 0,
    isEvalSupported: false,
  });
  const pdf = await loadingTask.promise;
  try {
    const firstPage = await pdf.getPage(1);
    const viewport = firstPage.getViewport({ scale: 1.8 });
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('미리보기 이미지를 그릴 수 없습니다.');
    }
    await firstPage.render({
      canvasContext: context,
      viewport,
    }).promise;
    return canvas.toDataURL('image/png');
  } finally {
    pdf.destroy();
  }
}

function toPayloadFromResult(
  form: CustomerKIoiHaResult,
): CustomerKIoiHaPayload {
  return {
    q1: form.q1,
    q2: form.q2,
    q3: form.q3,
    q4: form.q4,
    q5: form.q5,
    q6: form.q6,
    q7: form.q7,
  };
}

// K-IOI-HA PDF 미리보기 준비(없으면 생성)와 다운로드를 모달에서 재사용한다.
export default function useKIoiHaPdfPreview(
  customerId: number,
): UseKIoiHaPdfPreviewReturn {
  const [isPreparing, setIsPreparing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState('');
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  // 미리보기 1~4단계: 설문 조회 → 필요 시 재저장(PDF 생성) → PDF 조회 → 모달 표시/다운로드 준비
  const preparePreview = useCallback(async () => {
    if (!customerId || customerId <= 0) {
      setErrorMessage('고객 식별값이 올바르지 않습니다.');
      return;
    }

    setIsPreparing(true);
    setErrorMessage('');
    try {
      const formRes = await getCustomerKIoiHaApi(customerId);
      const formData = formRes?.data as
        | {
            code?: string;
            message?: string;
            result?: CustomerKIoiHaResult | null;
          }
        | undefined;
      if (!formData || formData.code !== '0000') {
        throw new Error(
          formData?.message ?? '설문 데이터를 불러오지 못했습니다.',
        );
      }

      let form = formData.result;
      if (!form) {
        throw new Error('설문 기본 데이터를 불러오지 못했습니다.');
      }

      // PDF가 없으면 현재 답안을 그대로 재저장해 서버 PDF를 자동 생성한다.
      if (!form.pdfFileKey) {
        const putRes = await putCustomerKIoiHaApi(
          customerId,
          toPayloadFromResult(form),
        );
        const putData = putRes?.data as
          | {
              code?: string;
              message?: string;
              result?: CustomerKIoiHaResult | null;
            }
          | undefined;
        if (!putData || putData.code !== '0000') {
          throw new Error(putData?.message ?? 'PDF 자동 생성에 실패했습니다.');
        }
        if (putData.result) {
          form = putData.result;
        }
      }

      const pdfRes = await getCustomerKIoiHaPdfApi(customerId);
      if (!pdfRes || pdfRes.status < 200 || pdfRes.status >= 300) {
        throw new Error('PDF를 불러오지 못했습니다.');
      }
      const blob = pdfRes.data as unknown as Blob;
      if (!(blob instanceof Blob) || blob.size === 0) {
        throw new Error('PDF 데이터가 비어 있습니다.');
      }

      setPdfBlob(blob);
      const previewImageDataUrl = await toPreviewImageDataUrl(blob);
      setPreviewUrl(previewImageDataUrl);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'PDF 미리보기를 준비하지 못했습니다.',
      );
      setPdfBlob(null);
      setPreviewUrl('');
    } finally {
      setIsPreparing(false);
    }
  }, [customerId]);

  const downloadPdf = useCallback(() => {
    if (!pdfBlob) {
      return;
    }
    // 미리보기에서 확보한 동일 Blob을 그대로 파일로 저장한다.
    generateFile(
      pdfBlob,
      `K-IOI-HA_STEP12_${customerId}_${dayjs().format('YYYY_MM_DD')}.pdf`,
    );
  }, [customerId, pdfBlob]);

  useEffect(() => {
    void preparePreview();
  }, [preparePreview]);

  return {
    isPreparing,
    previewUrl,
    errorMessage,
    preparePreview,
    downloadPdf,
  };
}
