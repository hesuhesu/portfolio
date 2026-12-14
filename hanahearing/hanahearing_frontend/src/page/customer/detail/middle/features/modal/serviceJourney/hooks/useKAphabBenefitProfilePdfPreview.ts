import { useCallback, useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import {
  BENEFIT_PROFILE_PDF_LAYOUT_STEP8_BUNDLE,
  BENEFIT_PROFILE_SURVEY_STALE_MS,
  benefitProfileQueryKey,
  fetchBenefitProfileSurveyResult,
  getCustomerKAphabBenefitProfilePdfApi,
  getCustomerKAphabBenefitProfilePreviewPrintApi,
} from '../../../../../../../../api/customer/kAphabBenefitProfile';
import generateFile from '../../../../../../../../common/utils/generateFile';

type UseKAphabBenefitProfilePdfPreviewReturn = {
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

// 합본 PDF 미리보기(2~3페이지)·다운로드 — layout 으로 초기상담 포함 여부 분기
export default function useKAphabBenefitProfilePdfPreview(
  customerId: number,
  pdfLayout: string = BENEFIT_PROFILE_PDF_LAYOUT_STEP8_BUNDLE,
): UseKAphabBenefitProfilePdfPreviewReturn {
  const queryClient = useQueryClient();
  const [isPreparing, setIsPreparing] = useState(false);
  const [pages, setPages] = useState<string[]>([]);
  const [page, setPage] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');

  const preparePreview = useCallback(async () => {
    if (!customerId || customerId <= 0) {
      setErrorMessage('고객 식별값이 올바르지 않습니다.');
      return;
    }

    setIsPreparing(true);
    setErrorMessage('');
    try {
      const key = benefitProfileQueryKey(customerId);
      await queryClient.fetchQuery({
        queryKey: key,
        queryFn: () => fetchBenefitProfileSurveyResult(customerId),
        staleTime: BENEFIT_PROFILE_SURVEY_STALE_MS,
      });

      const previewRes = await getCustomerKAphabBenefitProfilePreviewPrintApi(
        customerId,
        pdfLayout,
      );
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
  }, [customerId, queryClient, pdfLayout]);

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
    const pdfRes = await getCustomerKAphabBenefitProfilePdfApi(
      customerId,
      pdfLayout,
    );
    if (!pdfRes || pdfRes.status < 200 || pdfRes.status >= 300) {
      setErrorMessage('PDF를 불러오지 못했습니다.');
      return;
    }
    const blob = pdfRes.data as unknown as Blob;
    if (!(blob instanceof Blob) || blob.size === 0) {
      setErrorMessage('PDF 데이터가 비어 있습니다.');
      return;
    }
    generateFile(
      blob,
      `K-APHAB_BenefitProfile_${customerId}_${dayjs().format('YYYY_MM_DD')}.pdf`,
    );
  }, [customerId, isPreparing, pdfLayout]);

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
