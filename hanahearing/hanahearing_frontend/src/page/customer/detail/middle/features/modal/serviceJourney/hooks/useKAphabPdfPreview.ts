import { useCallback, useEffect, useState } from 'react';
import dayjs from 'dayjs';
import {
  getCustomerKAphabFormAApi,
  getCustomerKAphabFormAPreviewPrintApi,
  getCustomerKAphabFormAPdfApi,
  putCustomerKAphabFormAApi,
  type CustomerKAphabFormAPayload,
  type CustomerKAphabFormAResult,
} from '../../../../../../../../api/customer/kAphabFormA';
import generateFile from '../../../../../../../../common/utils/generateFile';

type UseKAphabPdfPreviewReturn = {
  isPreparing: boolean;
  pages: string[];
  page: number;
  canMovePrev: boolean;
  canMoveNext: boolean;
  errorMessage: string;
  preparePreview: () => Promise<void>;
  movePage: (offset: number) => void;
  downloadPdf: () => void;
};

function toPayloadFromResult(
  form: CustomerKAphabFormAResult,
): CustomerKAphabFormAPayload {
  return {
    hearingAidWearing: form.hearingAidWearing,
    q1: form.q1,
    q2: form.q2,
    q3: form.q3,
    q4: form.q4,
    q5: form.q5,
    q6: form.q6,
    q7: form.q7,
    q8: form.q8,
    q9: form.q9,
    q10: form.q10,
  };
}

// K-APHAB PDF 미리보기 준비(없으면 생성)와 다운로드를 모달에서 재사용한다.
export default function useKAphabPdfPreview(
  customerId: number,
): UseKAphabPdfPreviewReturn {
  const [isPreparing, setIsPreparing] = useState(false);
  const [pages, setPages] = useState<string[]>([]);
  const [page, setPage] = useState(0);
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
      const formRes = await getCustomerKAphabFormAApi(customerId);
      const formData = formRes?.data as
        | {
            code?: string;
            message?: string;
            result?: CustomerKAphabFormAResult | null;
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
        const putRes = await putCustomerKAphabFormAApi(
          customerId,
          toPayloadFromResult(form),
        );
        const putData = putRes?.data as
          | {
              code?: string;
              message?: string;
              result?: CustomerKAphabFormAResult | null;
            }
          | undefined;
        if (!putData || putData.code !== '0000') {
          throw new Error(putData?.message ?? 'PDF 자동 생성에 실패했습니다.');
        }
        if (putData.result) {
          form = putData.result;
        }
      }

      const previewRes =
        await getCustomerKAphabFormAPreviewPrintApi(customerId);
      if (!previewRes || previewRes.status < 200 || previewRes.status >= 300) {
        throw new Error('미리보기 이미지를 불러오지 못했습니다.');
      }
      const pageData = previewRes.data as unknown as string[];
      if (!Array.isArray(pageData) || pageData.length === 0) {
        throw new Error('표시할 미리보기 페이지가 없습니다.');
      }

      setPages(pageData);
      setPage(0);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'PDF 미리보기를 준비하지 못했습니다.',
      );
      setPages([]);
      setPage(0);
    } finally {
      setIsPreparing(false);
    }
  }, [customerId]);

  const movePage = useCallback(
    (offset: number) => {
      setPage((prev) => {
        const next = prev + offset;
        if (next < 0 || next >= pages.length) {
          return prev;
        }
        return next;
      });
    },
    [pages.length],
  );

  const downloadPdf = useCallback(async () => {
    if (isPreparing) {
      return;
    }
    const pdfRes = await getCustomerKAphabFormAPdfApi(customerId);
    if (!pdfRes || pdfRes.status < 200 || pdfRes.status >= 300) {
      setErrorMessage('PDF를 불러오지 못했습니다.');
      return;
    }
    const blob = pdfRes.data as unknown as Blob;
    if (!(blob instanceof Blob) || blob.size === 0) {
      setErrorMessage('PDF 데이터가 비어 있습니다.');
      return;
    }
    // 다운로드는 저장된 PDF 원본을 그대로 사용한다.
    generateFile(
      blob,
      `K-APHAB_FormA_${customerId}_${dayjs().format('YYYY_MM_DD')}.pdf`,
    );
  }, [customerId, isPreparing]);

  useEffect(() => {
    void preparePreview();
  }, [preparePreview]);

  return {
    isPreparing,
    pages,
    page,
    canMovePrev: page > 0,
    canMoveNext: page < pages.length - 1,
    errorMessage,
    preparePreview,
    movePage,
    downloadPdf,
  };
}
