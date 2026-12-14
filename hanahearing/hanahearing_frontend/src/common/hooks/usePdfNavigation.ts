import { useState, useEffect, useCallback } from 'react';
import {
  getPdfPageCount,
  navigateToNextPage,
  navigateToPreviousPage,
  buildPdfEmbedUrl,
  getPdfNavigationState,
  clampPageNumber,
  clearPdfPageCountCache,
  type PdfNavigationResult,
} from '../utils/pdfUtils';

/**
 * PDF 네비게이션 훅 옵션 인터페이스
 */
export interface UsePdfNavigationOptions {
  /** PDF 파일 URL */
  pdfUrl: string;
  /** 초기 페이지 번호 (기본값: 1) */
  initialPage?: number;
  /** 페이지 변경 시 콜백 함수 */
  onPageChange?: (page: number, totalPages: number) => void;
  /** 페이지 수 로드 완료 시 콜백 함수 */
  onPageCountLoaded?: (totalPages: number) => void;
  /** 에러 발생 시 콜백 함수 */
  onError?: (error: string) => void;
  /** embed URL 빌드 옵션 */
  embedOptions?: {
    view?: 'FitH' | 'FitV' | 'Fit';
    zoom?: number;
    toolbar?: boolean;
    navpanes?: boolean;
  };
}

/**
 * PDF 네비게이션 훅 반환값 인터페이스
 */
export interface UsePdfNavigationReturn {
  /** 현재 페이지 번호 */
  currentPage: number;
  /** 총 페이지 수 */
  totalPages: number;
  /** 로딩 상태 */
  isLoading: boolean;
  /** 에러 메시지 */
  error: string | null;
  /** 이전 페이지로 이동 가능 여부 */
  canGoPrevious: boolean;
  /** 다음 페이지로 이동 가능 여부 */
  canGoNext: boolean;
  /** 첫 페이지 여부 */
  isFirstPage: boolean;
  /** 마지막 페이지 여부 */
  isLastPage: boolean;
  /** 페이지 정보 문자열 (예: "1 / 10") */
  pageInfo: string;
  /** embed용 PDF URL (페이지 파라미터 포함) */
  embedUrl: string;
  /** 다음 페이지로 이동 */
  goToNext: () => PdfNavigationResult;
  /** 이전 페이지로 이동 */
  goToPrevious: () => PdfNavigationResult;
  /** 특정 페이지로 이동 */
  goToPage: (page: number) => void;
  /** 첫 페이지로 이동 */
  goToFirst: () => void;
  /** 마지막 페이지로 이동 */
  goToLast: () => void;
  /** PDF 새로고침 (페이지 수 재로드) */
  refresh: () => Promise<void>;
  /** 캐시 클리어 */
  clearCache: () => void;
}

/**
 * PDF 페이지 네비게이션을 위한 커스텀 훅
 *
 * @param options - 네비게이션 옵션
 * @returns PDF 네비게이션 상태 및 함수들
 */
export function usePdfNavigation(
  options: UsePdfNavigationOptions,
): UsePdfNavigationReturn {
  const {
    pdfUrl,
    initialPage = 1,
    onPageChange,
    onPageCountLoaded,
    onError,
    embedOptions = {},
  } = options;

  // 상태 관리
  const [currentPage, setCurrentPage] = useState<number>(initialPage);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // PDF 페이지 수 로드
  const loadPageCount = useCallback(async () => {
    if (!pdfUrl) {
      setError('PDF URL이 제공되지 않았습니다.');
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const pageCount = await getPdfPageCount(pdfUrl);
      setTotalPages(pageCount);

      // 현재 페이지가 유효하지 않으면 첫 페이지로 이동
      const validPage = clampPageNumber(currentPage, pageCount);
      if (validPage !== currentPage) {
        setCurrentPage(validPage);
      }

      onPageCountLoaded?.(pageCount);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'PDF 로드 중 오류가 발생했습니다.';
      setError(errorMessage);
      onError?.(errorMessage);
      setTotalPages(1); // 오류 시 기본값
    } finally {
      setIsLoading(false);
    }
  }, [pdfUrl, currentPage, onPageCountLoaded, onError]);

  // PDF URL 변경 시 페이지 수 재로드
  useEffect(() => {
    loadPageCount();
  }, [loadPageCount]);

  // 초기 페이지 설정
  useEffect(() => {
    if (initialPage !== currentPage && totalPages > 0) {
      const validPage = clampPageNumber(initialPage, totalPages);
      setCurrentPage(validPage);
    }
  }, [initialPage, totalPages]);

  // 페이지 변경 시 콜백 호출
  useEffect(() => {
    if (totalPages > 0) {
      onPageChange?.(currentPage, totalPages);
    }
  }, [currentPage, totalPages, onPageChange]);

  // 네비게이션 상태 계산
  const navigationState = getPdfNavigationState(currentPage, totalPages);

  // embed URL 생성
  const embedUrl = buildPdfEmbedUrl(pdfUrl, currentPage, embedOptions);

  // 네비게이션 함수들
  const goToNext = useCallback((): PdfNavigationResult => {
    const result = navigateToNextPage(currentPage, totalPages);
    if (result.canNavigate) {
      setCurrentPage(result.newPage);
    }
    return result;
  }, [currentPage, totalPages]);

  const goToPrevious = useCallback((): PdfNavigationResult => {
    const result = navigateToPreviousPage(currentPage, totalPages);
    if (result.canNavigate) {
      setCurrentPage(result.newPage);
    }
    return result;
  }, [currentPage, totalPages]);

  const goToPage = useCallback(
    (page: number) => {
      const validPage = clampPageNumber(page, totalPages);
      setCurrentPage(validPage);
    },
    [totalPages],
  );

  const goToFirst = useCallback(() => {
    setCurrentPage(1);
  }, []);

  const goToLast = useCallback(() => {
    if (totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [totalPages]);

  const refresh = useCallback(async () => {
    await loadPageCount();
  }, [loadPageCount]);

  const clearCache = useCallback(() => {
    clearPdfPageCountCache(pdfUrl);
  }, [pdfUrl]);

  return {
    // 상태
    currentPage,
    totalPages,
    isLoading,
    error,

    // 네비게이션 상태
    canGoPrevious: navigationState.canGoToPrevious,
    canGoNext: navigationState.canGoToNext,
    isFirstPage: navigationState.isFirstPage,
    isLastPage: navigationState.isLastPage,
    pageInfo: navigationState.pageInfo,

    // URL
    embedUrl,

    // 액션 함수들
    goToNext,
    goToPrevious,
    goToPage,
    goToFirst,
    goToLast,
    refresh,
    clearCache,
  };
}

/**
 * PDF 네비게이션 훅 (간소화된 버전)
 * useFileUploaderDnd와 같은 기존 컴포넌트에서 쉽게 사용할 수 있는 버전
 *
 * @param pdfUrl - PDF 파일 URL
 * @param initialPage - 초기 페이지 번호
 * @returns 간소화된 네비게이션 객체
 */
export function usePdfNavigationSimple(
  pdfUrl: string,
  initialPage: number = 1,
) {
  const navigation = usePdfNavigation({
    pdfUrl,
    initialPage,
  });

  return {
    currentPage: navigation.currentPage,
    totalPages: navigation.totalPages,
    isLoading: navigation.isLoading,
    embedUrl: navigation.embedUrl,
    canGoPrevious: navigation.canGoPrevious,
    canGoNext: navigation.canGoNext,
    pageInfo: navigation.pageInfo,
    goToNext: navigation.goToNext,
    goToPrevious: navigation.goToPrevious,
    goToPage: navigation.goToPage,
  };
}

export default usePdfNavigation;
