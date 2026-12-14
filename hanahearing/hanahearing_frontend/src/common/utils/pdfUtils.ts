/**
 * PDF 관련 유틸리티 함수들
 */

import * as pdfjsLib from 'pdfjs-dist';

/**
 * PDF URL에 페이지 및 뷰어 옵션을 추가합니다.
 *
 * @param baseUrl - 기본 PDF URL
 * @param options - PDF 뷰어 옵션
 * @returns 옵션이 추가된 PDF URL
 */
export function buildPdfUrl(
  baseUrl: string,
  options: {
    page?: number;
    toolbar?: boolean;
    navpanes?: boolean;
    scrollbar?: boolean;
    statusbar?: boolean;
    messages?: boolean;
    view?: 'Fit' | 'FitH' | 'FitV' | 'FitB' | 'FitBH' | 'FitBV';
    zoom?: number | 'auto';
  } = {},
): string {
  const {
    page = 1,
    toolbar = false,
    navpanes = false,
    scrollbar = true,
    statusbar = false,
    messages = false,
    view = 'FitH',
    zoom = 100,
  } = options;

  // URL 파라미터 구성
  const params = new URLSearchParams();

  if (toolbar !== undefined) params.set('toolbar', toolbar ? '1' : '0');
  if (navpanes !== undefined) params.set('navpanes', navpanes ? '1' : '0');
  if (scrollbar !== undefined) params.set('scrollbar', scrollbar ? '1' : '0');
  if (statusbar !== undefined) params.set('statusbar', statusbar ? '1' : '0');
  if (messages !== undefined) params.set('messages', messages ? '1' : '0');
  if (view) params.set('view', view);
  if (zoom) params.set('zoom', zoom.toString());

  const paramString = params.toString();
  const fragment = page > 1 ? `#page=${page}` : '';

  return `${baseUrl}${paramString ? '?' + paramString : ''}${fragment}`;
}

/**
 * 파일 확장자로 PDF 파일인지 확인합니다.
 *
 * @param fileName - 파일명
 * @returns PDF 파일 여부
 */
export function isPdfFile(fileName: string): boolean {
  if (!fileName) return false;

  const extension = fileName.split('.').pop()?.toLowerCase();
  return extension === 'pdf';
}

/**
 * MIME 타입으로 PDF 파일인지 확인합니다.
 *
 * @param mimeType - MIME 타입
 * @returns PDF 파일 여부
 */
export function isPdfMimeType(mimeType: string): boolean {
  return mimeType === 'application/pdf';
}

/**
 * File 객체가 PDF인지 확인합니다.
 *
 * @param file - File 객체
 * @returns PDF 파일 여부
 */
export function isPdfFileObject(file: File): boolean {
  return isPdfMimeType(file.type) || isPdfFile(file.name);
}

/**
 * PDF 파일 크기를 읽기 쉬운 형태로 변환합니다.
 *
 * @param bytes - 바이트 단위 파일 크기
 * @returns 읽기 쉬운 파일 크기 문자열
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * PDF 파일 정보를 추출합니다.
 *
 * @param file - File 객체 또는 파일 정보
 * @returns PDF 파일 정보
 */
export function extractPdfInfo(file: File | { name: string; size?: number }) {
  const name = file.name;
  const size = 'size' in file ? file.size : undefined;

  return {
    name,
    size,
    formattedSize: size ? formatFileSize(size) : undefined,
    isPdf: isPdfFile(name),
    extension: name.split('.').pop()?.toLowerCase(),
  };
}

/**
 * PDF 뷰어가 지원되는 브라우저인지 확인합니다.
 *
 * @returns PDF 뷰어 지원 여부
 */
export function isPdfViewerSupported(): boolean {
  // Chrome, Firefox, Safari, Edge 등에서 PDF 뷰어 지원
  const userAgent = navigator.userAgent.toLowerCase();

  return (
    userAgent.includes('chrome') ||
    userAgent.includes('firefox') ||
    userAgent.includes('safari') ||
    userAgent.includes('edge')
  );
}

/**
 * PDF 다운로드를 시작합니다.
 *
 * @param url - PDF 파일 URL
 * @param fileName - 다운로드할 파일명
 */
export function downloadPdf(url: string, fileName?: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName || 'document.pdf';

  // 임시로 DOM에 추가하여 클릭
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * PDF를 새 창에서 엽니다.
 *
 * @param url - PDF 파일 URL
 * @param windowFeatures - 새 창 옵션
 */
export function openPdfInNewWindow(
  url: string,
  windowFeatures = 'width=800,height=600,scrollbars=yes,resizable=yes',
): Window | null {
  return window.open(url, '_blank', windowFeatures);
}

/**
 * PDF URL을 데이터 URL로 변환합니다 (Blob 사용).
 *
 * @param file - File 객체
 * @returns Promise<string> - 데이터 URL
 */
export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('파일을 데이터 URL로 변환할 수 없습니다.'));
      }
    };

    reader.onerror = () => {
      reject(new Error('파일 읽기 중 오류가 발생했습니다.'));
    };

    reader.readAsDataURL(file);
  });
}

/**
 * PDF 페이지 범위가 유효한지 확인합니다.
 *
 * @param page - 확인할 페이지 번호
 * @param totalPages - 총 페이지 수
 * @returns 유효한 페이지 여부
 */
export function isValidPageNumber(page: number, totalPages: number): boolean {
  return Number.isInteger(page) && page >= 1 && page <= totalPages;
}

/**
 * PDF 뷰어 기본 설정을 반환합니다.
 *
 * @returns PDF 뷰어 기본 옵션
 */
export function getDefaultPdfViewerOptions() {
  return {
    toolbar: false,
    navpanes: false,
    scrollbar: true,
    statusbar: false,
    messages: false,
    view: 'FitH' as const,
    zoom: 100,
  };
}

/**
 * 페이지 번호를 안전한 범위로 제한합니다.
 *
 * @param page - 페이지 번호
 * @param totalPages - 총 페이지 수
 * @returns 안전한 범위의 페이지 번호
 */
export function clampPageNumber(page: number, totalPages: number): number {
  return Math.max(1, Math.min(page, totalPages));
}

/**
 * PDF 에러 메시지를 사용자 친화적으로 변환합니다.
 *
 * @param error - 에러 객체 또는 메시지
 * @returns 사용자 친화적 에러 메시지
 */
export function formatPdfError(error: Error | string): string {
  const message = typeof error === 'string' ? error : error.message;

  if (message.includes('404')) {
    return 'PDF 파일을 찾을 수 없습니다.';
  }
  if (message.includes('403')) {
    return 'PDF 파일에 접근할 권한이 없습니다.';
  }
  if (message.includes('network')) {
    return '네트워크 연결을 확인해주세요.';
  }
  if (message.includes('cors')) {
    return 'PDF 파일 로드 중 보안 오류가 발생했습니다.';
  }

  return 'PDF 파일을 로드할 수 없습니다.';
}

// ==================== PDF 페이지 네비게이션 전용 함수 ====================
/**
 * PDF 네비게이션 결과 인터페이스
 */
export interface PdfNavigationResult {
  newPage: number;
  canNavigate: boolean;
  reason?: 'first_page' | 'last_page' | 'invalid_page';
}

/**
 * PDF 페이지 수 캐시 (메모리 캐시)
 */
const pdfPageCountCache = new Map<string, number>();

/**
 * PDF URL에서 페이지 관련 파라미터를 제거하여 원본 PDF URL을 반환합니다.
 * 페이지 수 파악 시 사용하여 서버가 전체 PDF를 보내도록 합니다.
 *
 * @param url - PDF 파일 URL (페이지 파라미터 포함 가능)
 * @returns 페이지 파라미터가 제거된 원본 PDF URL
 */
export function cleanPdfUrlForPageCount(url: string): string {
  try {
    const urlObj = new URL(url);

    // 모든 PDF 뷰어 관련 쿼리 파라미터 제거 (더 포괄적으로)
    const paramsToRemove = [
      'page',
      'view',
      'zoom',
      'toolbar',
      'navpanes',
      'scrollbar',
      'statusbar',
      'messages',
      'pagemode',
      'fdf',
      'search',
      'highlight',
      'nameddest',
    ];

    paramsToRemove.forEach((param) => {
      urlObj.searchParams.delete(param);
    });

    // fragment 완전 제거 (#page=2, #view=FitH 등)
    urlObj.hash = '';

    const cleanedUrl = urlObj.toString();

    // 디버깅 로그 추가
    if (url !== cleanedUrl) {
      console.log(`PDF URL 정리: ${url} → ${cleanedUrl}`);
    }

    return cleanedUrl;
  } catch (error) {
    // URL 파싱 실패 시 더 안전한 처리
    console.warn('URL 파싱 실패, 단순 처리:', error);

    // 쿼리 파라미터와 fragment 완전 제거
    let cleanUrl = url;

    // ? 이후 모든 것 제거
    const queryIndex = cleanUrl.indexOf('?');
    if (queryIndex !== -1) {
      cleanUrl = cleanUrl.substring(0, queryIndex);
    }

    // # 이후 모든 것 제거
    const hashIndex = cleanUrl.indexOf('#');
    if (hashIndex !== -1) {
      cleanUrl = cleanUrl.substring(0, hashIndex);
    }

    console.log(`단순 URL 정리: ${url} → ${cleanUrl}`);
    return cleanUrl;
  }
}

/**
 * PDF 파일을 ArrayBuffer로 다운로드합니다.
 *
 * @param url - PDF 파일 URL
 * @returns Promise<ArrayBuffer> - PDF 바이너리 데이터
 */
export async function downloadPdfBuffer(url: string): Promise<ArrayBuffer> {
  try {
    console.log('PDF 다운로드 시작:', url);
    const response = await fetch(url);

    console.log('응답 상태:', {
      status: response.status,
      statusText: response.statusText,
      ok: response.ok,
      headers: Object.fromEntries(response.headers.entries()),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const contentType = response.headers.get('content-type');
    const contentLength = response.headers.get('content-length');

    console.log('응답 헤더 정보:', {
      contentType,
      contentLength,
      expectedPdf: contentType?.includes('application/pdf'),
    });

    if (contentType && !contentType.includes('application/pdf')) {
      console.warn('⚠️ Content-Type이 PDF가 아닙니다:', contentType);
      // PDF가 아니어도 일단 다운로드해서 확인해보자
    }

    const buffer = await response.arrayBuffer();

    console.log('다운로드 완료:', {
      actualSize: buffer.byteLength,
      expectedSize: contentLength ? parseInt(contentLength) : 'unknown',
    });

    // 파일 헤더 확인
    const uint8Array = new Uint8Array(buffer);
    const header = Array.from(uint8Array.slice(0, 8))
      .map((byte) => String.fromCharCode(byte))
      .join('');

    console.log(
      '파일 헤더:',
      header,
      '(바이트:',
      Array.from(uint8Array.slice(0, 8)),
      ')',
    );

    return buffer;
  } catch (error) {
    console.error('PDF 다운로드 중 오류:', error);
    throw new Error(
      `PDF 다운로드 실패: ${error instanceof Error ? error.message : 'Unknown error'}`,
    );
  }
}

/**
 * 압축된 PDF 스트림에서 페이지 수를 찾으려고 시도합니다.
 * FlateDecode(zlib) 압축을 해제하여 숨겨진 페이지 정보를 찾습니다.
 *
 * @param buffer - PDF ArrayBuffer
 * @param pdfText - 이미 추출된 PDF 텍스트
 * @returns 페이지 수 (찾지 못하면 1 반환)
 */
function tryDecompressedParsing(buffer: ArrayBuffer, pdfText: string): number {
  try {
    console.log('압축 해제 파싱 시작...');

    // FlateDecode 스트림 찾기
    const streamPattern =
      /<<[^>]*\/Filter[^>]*FlateDecode[^>]*>>[\s\r\n]*stream[\s\r\n]*([\s\S]*?)[\s\r\n]*endstream/gi;
    const streams: string[] = [];
    let match;

    while (
      (match = streamPattern.exec(pdfText)) !== null &&
      streams.length < 10
    ) {
      streams.push(match[1]);
    }

    console.log(`${streams.length}개의 압축된 스트림 발견`);

    if (streams.length === 0) {
      // 대안: 더 간단한 패턴으로 스트림 찾기
      const simpleStreamPattern =
        /stream[\s\r\n]*([\s\S]*?)[\s\r\n]*endstream/gi;
      let simpleMatch;
      while (
        (simpleMatch = simpleStreamPattern.exec(pdfText)) !== null &&
        streams.length < 5
      ) {
        const streamContent = simpleMatch[1].trim();
        // 바이너리 데이터로 보이는 경우만 포함 (압축된 데이터)
        if (streamContent.length > 50 && streamContent.includes('x')) {
          streams.push(streamContent);
        }
      }
      console.log(`대안 패턴으로 ${streams.length}개의 스트림 추가 발견`);
    }

    // 각 스트림에 대해 zlib 압축 해제 시도
    for (let i = 0; i < streams.length; i++) {
      try {
        const streamData = streams[i].trim();

        // 스트림을 바이너리로 변환
        const binaryData = new Uint8Array(streamData.length);
        for (let j = 0; j < streamData.length; j++) {
          binaryData[j] = streamData.charCodeAt(j);
        }

        // zlib 압축 해제 시도 (pako 라이브러리가 있다면 사용)
        let decompressed: string | null = null;

        if (typeof window !== 'undefined' && (window as any).pako) {
          try {
            const inflated = (window as any).pako.inflate(binaryData, {
              to: 'string',
            });
            decompressed = inflated;
          } catch (pakoError) {
            // pako 실패 시 무시
          }
        }

        // 간단한 압축 해제 시도 (zlib 헤더 확인)
        if (!decompressed && binaryData.length > 2) {
          // zlib 매직 넘버 확인 (0x78로 시작하는 경우가 많음)
          if (binaryData[0] === 0x78) {
            try {
              // 브라우저 내장 DecompressionStream 시도
              if (
                typeof window !== 'undefined' &&
                'DecompressionStream' in window
              ) {
                // 여기서는 동기적으로 처리하기 어려우므로 패스
              }
            } catch (decompressionError) {
              // 무시
            }
          }
        }

        if (decompressed) {
          console.log(`스트림 ${i} 압축 해제 성공 (${decompressed.length}자)`);

          // 압축 해제된 내용에서 페이지 수 찾기
          const pagePatterns = [
            /\/Type\s*\/Pages[\s\S]*?\/Count\s*(\d+)/gi,
            /\/Pages[\s\S]*?\/Count\s*(\d+)/gi,
            /\/Count\s*(\d+)/gi,
          ];

          for (const pattern of pagePatterns) {
            pattern.lastIndex = 0;
            const pageMatch = pattern.exec(decompressed);
            if (pageMatch) {
              const pageCount = parseInt(pageMatch[1], 10);
              if (pageCount > 1 && pageCount <= 1000) {
                console.log(`압축 해제된 스트림에서 ${pageCount}페이지 발견!`);
                return pageCount;
              }
            }
          }
        }
      } catch (streamError) {
        console.warn(`스트림 ${i} 처리 실패:`, streamError);
      }
    }

    // 마지막 수단: PDF 객체 참조 추적
    console.log('PDF 객체 참조 추적 시도...');
    return tryObjectReferenceTracking(pdfText);
  } catch (error) {
    console.warn('압축 해제 파싱 실패:', error);
    return 1;
  }
}

/**
 * PDF 객체 참조를 추적하여 페이지 수를 찾습니다.
 * 간접 참조를 통해 페이지 정보가 숨겨진 경우에 사용합니다.
 */
function tryObjectReferenceTracking(pdfText: string): number {
  try {
    console.log('객체 참조 추적 시작...');

    // 1. 루트 카탈로그 찾기
    const catalogMatch = pdfText.match(/\/Root\s+(\d+)\s+(\d+)\s+R/);
    if (!catalogMatch) {
      console.log('루트 카탈로그를 찾을 수 없습니다.');
      return 1;
    }

    const rootObjId = catalogMatch[1];
    console.log(`루트 객체 ID: ${rootObjId}`);

    // 2. 루트 객체에서 Pages 참조 찾기
    const rootObjPattern = new RegExp(
      `${rootObjId}\\s+\\d+\\s+obj[\\s\\S]*?endobj`,
      'gi',
    );
    const rootObjMatch = rootObjPattern.exec(pdfText);

    if (!rootObjMatch) {
      console.log('루트 객체를 찾을 수 없습니다.');
      return 1;
    }

    const rootObj = rootObjMatch[0];
    const pagesRefMatch = rootObj.match(/\/Pages\s+(\d+)\s+(\d+)\s+R/);

    if (!pagesRefMatch) {
      console.log('Pages 참조를 찾을 수 없습니다.');
      return 1;
    }

    const pagesObjId = pagesRefMatch[1];
    console.log(`Pages 객체 ID: ${pagesObjId}`);

    // 3. Pages 객체에서 Count 찾기
    const pagesObjPattern = new RegExp(
      `${pagesObjId}\\s+\\d+\\s+obj[\\s\\S]*?endobj`,
      'gi',
    );
    const pagesObjMatch = pagesObjPattern.exec(pdfText);

    if (!pagesObjMatch) {
      console.log('Pages 객체를 찾을 수 없습니다.');
      return 1;
    }

    const pagesObj = pagesObjMatch[0];
    const countMatch = pagesObj.match(/\/Count\s*(\d+)/);

    if (countMatch) {
      const pageCount = parseInt(countMatch[1], 10);
      if (pageCount > 1 && pageCount <= 1000) {
        console.log(`객체 참조 추적으로 ${pageCount}페이지 발견!`);
        return pageCount;
      }
    }

    console.log('객체 참조 추적 실패: Count를 찾을 수 없습니다.');
    return 1;
  } catch (error) {
    console.warn('객체 참조 추적 실패:', error);
    return 1;
  }
}

/**
 * PDF 바이너리에서 페이지 수를 파싱합니다. (개선된 버전)
 *
 * @param buffer - PDF ArrayBuffer
 * @returns 페이지 수 (파싱 실패 시 1 반환)
 */
export function parsePdfPageCount(buffer: ArrayBuffer): number {
  try {
    const uint8Array = new Uint8Array(buffer);

    // 1. 전략적 섹션 읽기 (대용량 PDF 대응)
    const readSections = [
      { start: 0, size: Math.min(150000, buffer.byteLength) }, // 헤더 150KB (기존 50KB에서 확장)
      { start: Math.max(0, buffer.byteLength - 100000), size: 100000 }, // 트레일러 100KB (기존 10KB에서 확장)
    ];

    // 중간 부분도 샘플링 (200KB 이상 파일의 경우)
    if (buffer.byteLength > 200000) {
      const midStart = Math.floor(buffer.byteLength / 2) - 50000;
      const midSize = Math.min(100000, buffer.byteLength - midStart);
      if (midStart > 0 && midSize > 0) {
        readSections.push({ start: midStart, size: midSize });
      }
    }

    let pdfText = '';

    // 각 섹션에서 텍스트 추출 (개선된 바이트 처리)
    for (const section of readSections) {
      const start = Math.max(0, section.start);
      const end = Math.min(buffer.byteLength, start + section.size);

      for (let i = start; i < end; i++) {
        const byte = uint8Array[i];
        // ASCII + 탭, 개행 문자 포함 (바이너리 노이즈 줄이기)
        if (
          (byte >= 32 && byte <= 126) ||
          byte === 9 ||
          byte === 10 ||
          byte === 13
        ) {
          pdfText += String.fromCharCode(byte);
        } else {
          // 바이너리 데이터는 공백으로 대체하여 패턴 매칭 방해 방지
          pdfText += ' ';
        }
      }
      pdfText += '\n'; // 섹션 구분
    }

    // 2. 강화된 정규식 패턴 (멀티라인, 공백 처리 개선)
    const enhancedPatterns = [
      // 1순위: Dictionary 내 Type/Pages Count (가장 정확)
      {
        regex:
          /<<[\s\S]*?\/Type[\s\n\r]*\/Pages[\s\S]*?\/Count[\s\n\r]*(\d+)[\s\S]*?>>/gi,
        priority: 1,
        name: 'Dictionary Type/Pages Count',
      },
      // 2순위: 개선된 Type/Pages 패턴 (멀티라인 지원)
      {
        regex: /\/Type[\s\n\r]*\/Pages[\s\S]*?\/Count[\s\n\r]*(\d+)/gi,
        priority: 2,
        name: 'Enhanced Type/Pages Count',
      },
      // 3순위: Pages 객체 Count (유연한 공백 처리)
      {
        regex: /\/Pages[\s\S]*?\/Count[\s\n\r]*(\d+)/gi,
        priority: 3,
        name: 'Enhanced Pages Count',
      },
      // 4순위: 루트 카탈로그 참조
      {
        regex: /\/Root[\s\S]*?\/Pages[\s\S]*?\/Count[\s\n\r]*(\d+)/gi,
        priority: 4,
        name: 'Root Pages Count',
      },
      // 5순위: 단독 Count (빈도 기반 검증)
      {
        regex: /\/Count[\s\n\r]*(\d+)/gi,
        priority: 5,
        name: 'Generic Count',
      },
    ];

    const foundPages: Array<{
      count: number;
      priority: number;
      name: string;
      context: string;
      frequency: number;
    }> = [];

    // 3. 패턴 매칭 및 컨텍스트 수집
    for (const pattern of enhancedPatterns) {
      pattern.regex.lastIndex = 0;
      let match;
      while ((match = pattern.regex.exec(pdfText)) !== null) {
        const pageCount = parseInt(match[1], 10);
        // 합리적인 페이지 수 범위 확인
        if (pageCount > 0 && pageCount <= 50000) {
          foundPages.push({
            count: pageCount,
            priority: pattern.priority,
            name: pattern.name,
            context: match[0].substring(0, 200), // 디버깅용 컨텍스트
            frequency: 1,
          });
        }
      }
    }

    if (foundPages.length === 0) {
      console.warn('PDF 페이지 수를 찾을 수 없습니다. 기본값 1 반환');

      // 상세한 디버깅 정보
      const debugInfo = {
        fileSize: buffer.byteLength,
        hasTypePages: pdfText.includes('/Type') && pdfText.includes('/Pages'),
        hasCount: pdfText.includes('/Count'),
        hasCompressedStreams:
          pdfText.includes('FlateDecode') || pdfText.includes('/Filter'),
        sectionsRead: readSections.length,
        pdfTextLength: pdfText.length,
        startsWithPDF: pdfText.startsWith('%PDF'),
        containsObj: pdfText.includes(' obj'),
        containsEndobj: pdfText.includes('endobj'),
        sampleText: pdfText.substring(0, 500), // 처음 500자 샘플
      };

      console.log('PDF 구조 디버그 정보:', debugInfo);

      // 압축된 스트림이 있는 경우 특별 처리
      if (debugInfo.hasCompressedStreams && !debugInfo.hasCount) {
        console.warn(
          '⚠️ PDF가 압축된 스트림을 포함합니다. 압축 해제 시도 중...',
        );

        try {
          const decompressedCount = tryDecompressedParsing(buffer, pdfText);
          if (decompressedCount > 1) {
            console.log(`🎉 압축 해제 후 ${decompressedCount}페이지 발견!`);
            return decompressedCount;
          }
        } catch (decompError) {
          console.warn('압축 해제 실패:', decompError);
        }
      }

      // PDF 헤더가 없으면 파일이 PDF가 아니거나 손상되었을 가능성
      if (!debugInfo.startsWithPDF) {
        console.error(
          '⚠️ PDF 헤더가 없습니다. 파일이 PDF가 아니거나 손상되었을 수 있습니다.',
        );
        console.log('파일 시작 부분:', pdfText.substring(0, 100));
      }

      // 객체가 없으면 PDF 구조가 비정상
      if (!debugInfo.containsObj) {
        console.error(
          '⚠️ PDF 객체를 찾을 수 없습니다. PDF 구조가 비정상이거나 암호화되었을 수 있습니다.',
        );
      }

      // HTML이나 오류 응답인지 확인
      if (pdfText.includes('<html') || pdfText.includes('<!DOCTYPE')) {
        console.error('❌ HTML 응답이 왔습니다. PDF 파일이 아닙니다.');
        console.log('HTML 내용 샘플:', pdfText.substring(0, 200));
      }

      // JSON 오류 응답인지 확인
      if (pdfText.trim().startsWith('{') && pdfText.includes('error')) {
        console.error('❌ JSON 오류 응답이 왔습니다.');
        try {
          const errorJson = JSON.parse(pdfText.trim());
          console.log('오류 내용:', errorJson);
        } catch (e) {
          console.log('JSON 파싱 실패, 원본:', pdfText.substring(0, 200));
        }
      }

      return 1;
    }

    // 4. 빈도 계산 (같은 값이 여러 번 나오면 신뢰도 증가)
    const countFrequency = new Map<number, number>();
    foundPages.forEach((page) => {
      countFrequency.set(page.count, (countFrequency.get(page.count) || 0) + 1);
    });

    foundPages.forEach((page) => {
      page.frequency = countFrequency.get(page.count) || 1;
    });

    // 5. 스마트 정렬 (우선순위 + 빈도 + 합리성)
    foundPages.sort((a, b) => {
      // 우선순위가 다르면 우선순위 기준
      if (a.priority !== b.priority) {
        return a.priority - b.priority;
      }
      // 같은 우선순위면 빈도가 높은 것 우선
      if (a.frequency !== b.frequency) {
        return b.frequency - a.frequency;
      }
      // 빈도도 같으면 더 합리적인 값 (1보다 큰 값 우선)
      if (a.count === 1 && b.count > 1) return 1;
      if (b.count === 1 && a.count > 1) return -1;
      return a.count - b.count;
    });

    const bestMatch = foundPages[0];

    // 6. 결과 검증 및 로깅
    const isReliable = bestMatch.priority <= 3 || bestMatch.frequency > 1;

    console.log(`PDF 페이지 수 파싱 결과: ${bestMatch.count}페이지`);
    console.log(`매칭 방법: ${bestMatch.name}`);
    console.log(
      `빈도: ${bestMatch.frequency}회, 신뢰도: ${isReliable ? '높음' : '낮음'}`,
    );

    if (foundPages.length > 1) {
      console.log(
        '발견된 모든 Count 값들:',
        foundPages.map((p) => `${p.count} (${p.name}, ${p.frequency}회)`),
      );
    }

    // 신뢰도가 낮으면 경고
    if (!isReliable && foundPages.length === 1) {
      console.warn(
        '⚠️ 페이지 수 신뢰도가 낮습니다. 실제 페이지와 다를 수 있습니다.',
      );
    }

    return bestMatch.count;
  } catch (error) {
    console.error('PDF 페이지 수 파싱 중 오류:', error);
    return 1; // 오류 발생 시 기본값
  }
}

/**
 * PDF 파일의 총 페이지 수를 가져옵니다. (캐시 포함, 폴백 전략 적용)
 * 페이지 파라미터가 포함된 URL이어도 원본 PDF의 전체 페이지 수를 반환합니다.
 *
 * @param pdfUrl - PDF 파일 URL (페이지 파라미터 포함 가능)
 * @returns Promise<number> - 총 페이지 수
 */
export async function getPdfPageCount(pdfUrl: string): Promise<number> {
  // 페이지 파라미터를 제거한 원본 URL로 캐시 키 생성
  const cleanUrl = cleanPdfUrlForPageCount(pdfUrl);

  // 캐시 확인 (clean URL 기준)
  if (pdfPageCountCache.has(cleanUrl)) {
    const cachedValue = pdfPageCountCache.get(cleanUrl)!;
    console.log(`PDF 페이지 수 캐시 사용: ${cachedValue}페이지`);
    return cachedValue;
  }

  let pageCount = 1; // 기본값
  let method = 'default';

  try {
    // 전략 1: 기본 바이너리 파싱
    console.log('PDF 페이지 수 로딩 시작:', cleanUrl);
    const buffer = await downloadPdfBuffer(cleanUrl);
    pageCount = parsePdfPageCount(buffer);
    method = 'binary_parsing';

    // 결과가 1이고 파일이 충분히 큰 경우 추가 전략 시도
    if (pageCount === 1 && buffer.byteLength > 50000) {
      console.log('기본 파싱 결과가 1페이지이므로 추가 검증 시도...');

      // 전략 2: 더 넓은 범위로 재시도
      const extendedPageCount = parseWithExtendedRange(buffer);
      if (extendedPageCount > 1) {
        pageCount = extendedPageCount;
        method = 'extended_parsing';
        console.log(`확장 파싱으로 ${pageCount}페이지 발견`);
      }

      // 전략 2.5: PDF.js 라이브러리 사용 (가장 신뢰할 수 있음)
      if (pageCount === 1) {
        try {
          const pdfjsCount = await tryPdfJsApi(buffer);
          if (pdfjsCount > 1) {
            pageCount = pdfjsCount;
            method = 'pdfjs_api';
            console.log(`PDF.js API로 ${pageCount}페이지 발견`);
          }
        } catch (pdfjsError) {
          console.warn('PDF.js API 실패:', pdfjsError);
        }
      }
    }

    // 전략 3: 브라우저 PDF API 폴백 (가능한 경우)
    if (
      pageCount === 1 &&
      typeof window !== 'undefined' &&
      'PDFDocument' in window
    ) {
      try {
        const pdfApiCount = await tryBrowserPdfApi(cleanUrl);
        if (pdfApiCount > 1) {
          pageCount = pdfApiCount;
          method = 'browser_api';
          console.log(`브라우저 PDF API로 ${pageCount}페이지 발견`);
        }
      } catch (apiError) {
        console.warn('브라우저 PDF API 실패:', apiError);
      }
    }
  } catch (error) {
    console.error('PDF 페이지 수 가져오기 실패:', error);

    // 전략 4: 네트워크 오류 시 헤더 기반 추정
    try {
      const estimatedCount = await estimateFromHeaders(cleanUrl);
      if (estimatedCount > 1) {
        pageCount = estimatedCount;
        method = 'header_estimation';
        console.log(`헤더 추정으로 ${pageCount}페이지 추정`);
      }
    } catch (headerError) {
      console.warn('헤더 기반 추정 실패:', headerError);
    }
  }

  // 캐시에 저장 (clean URL 기준) - 실패해도 1은 캐시하지 않음
  if (pageCount > 1) {
    pdfPageCountCache.set(cleanUrl, pageCount);
  }

  console.log(`PDF 페이지 수 로딩 완료: ${pageCount}페이지 (방법: ${method})`);

  // 신뢰도 경고
  if (pageCount === 1 && method === 'default') {
    console.warn(
      '⚠️ PDF 페이지 수를 정확히 파악하지 못했습니다. 실제로는 여러 페이지일 수 있습니다.',
    );
  }

  return pageCount;
}

/**
 * 확장된 범위로 PDF 파싱을 재시도합니다.
 */
function parseWithExtendedRange(buffer: ArrayBuffer): number {
  try {
    const uint8Array = new Uint8Array(buffer);

    // 전체 파일의 더 많은 부분을 읽기 (최대 500KB)
    const maxRead = Math.min(500000, buffer.byteLength);
    let pdfText = '';

    // 전체를 10개 청크로 나누어 샘플링
    const chunkCount = 10;
    const chunkSize = Math.floor(maxRead / chunkCount);

    for (let chunk = 0; chunk < chunkCount; chunk++) {
      const start = chunk * chunkSize;
      const end = Math.min(start + chunkSize, buffer.byteLength);

      for (let i = start; i < end; i++) {
        const byte = uint8Array[i];
        if (
          (byte >= 32 && byte <= 126) ||
          byte === 9 ||
          byte === 10 ||
          byte === 13
        ) {
          pdfText += String.fromCharCode(byte);
        } else {
          pdfText += ' ';
        }
      }
    }

    // 더 단순한 패턴으로 재시도
    const simplePatterns = [
      /\/Count\s+(\d+)/gi,
      /Count\s*:\s*(\d+)/gi,
      /Pages\s*:\s*(\d+)/gi,
    ];

    const foundCounts: number[] = [];

    for (const pattern of simplePatterns) {
      let match;
      pattern.lastIndex = 0;
      while ((match = pattern.exec(pdfText)) !== null) {
        const count = parseInt(match[1], 10);
        if (count > 1 && count <= 10000) {
          foundCounts.push(count);
        }
      }
    }

    if (foundCounts.length > 0) {
      // 가장 자주 나오는 값 선택
      const countMap = new Map<number, number>();
      foundCounts.forEach((count) => {
        countMap.set(count, (countMap.get(count) || 0) + 1);
      });

      let bestCount = 1;
      let bestFreq = 0;
      countMap.forEach((freq, count) => {
        if (freq > bestFreq) {
          bestCount = count;
          bestFreq = freq;
        }
      });

      return bestCount;
    }

    return 1;
  } catch (error) {
    console.error('확장 파싱 실패:', error);
    return 1;
  }
}
/**
 * PDF.js 라이브러리를 사용한 페이지 수 추출 시도 (npm 패키지 버전)
 */
async function tryPdfJsApi(buffer: ArrayBuffer): Promise<number> {
  try {
    console.log('PDF.js API 시도 중...');

    // Worker 설정 (한 번만 설정하면 됨)
    if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
      // npm 패키지 내장 워커 URL 사용
      pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
        'pdfjs-dist/build/pdf.worker.mjs',
        import.meta.url,
      ).toString();
      console.log('PDF.js Worker 설정 완료');
    }

    // ArrayBuffer를 Uint8Array로 변환
    const uint8Array = new Uint8Array(buffer);

    // PDF 문서 로드
    const loadingTask = pdfjsLib.getDocument({
      data: uint8Array,
      verbosity: 0, // 로그 줄이기
      isEvalSupported: false, // 보안상 eval 비활성화
    });

    const pdf = await loadingTask.promise;
    const pageCount = pdf.numPages;

    console.log(`PDF.js로 ${pageCount}페이지 확인됨`);

    // 메모리 정리
    pdf.destroy();

    return pageCount;
  } catch (error) {
    console.warn('PDF.js API 실패:', error);
    throw error;
  }
}

/**
 * 브라우저 PDF API를 사용한 페이지 수 추출 시도
 */
async function tryBrowserPdfApi(url: string): Promise<number> {
  // 이 함수는 향후 PDF.js 같은 라이브러리 통합 시 구현
  // 현재는 placeholder
  throw new Error('브라우저 PDF API 아직 구현되지 않음');
}

/**
 * HTTP 헤더를 통한 페이지 수 추정
 */
async function estimateFromHeaders(url: string): Promise<number> {
  try {
    // HEAD 요청으로 Content-Length 확인
    const response = await fetch(url, { method: 'HEAD' });
    const contentLength = response.headers.get('content-length');

    if (contentLength) {
      const sizeInBytes = parseInt(contentLength, 10);
      // 대략적인 추정: 평균 페이지당 50KB로 가정
      const estimatedPages = Math.max(1, Math.round(sizeInBytes / 50000));

      // 너무 큰 추정치는 제한
      return Math.min(estimatedPages, 1000);
    }

    return 1;
  } catch (error) {
    throw new Error('헤더 기반 추정 실패');
  }
}

/**
 * 다음 페이지로 이동합니다.
 *
 * @param currentPage - 현재 페이지 번호
 * @param totalPages - 총 페이지 수
 * @returns 네비게이션 결과
 */
export function navigateToNextPage(
  currentPage: number,
  totalPages: number,
): PdfNavigationResult {
  if (!isValidPageNumber(currentPage, totalPages)) {
    return {
      newPage: currentPage,
      canNavigate: false,
      reason: 'invalid_page',
    };
  }

  if (currentPage >= totalPages) {
    return {
      newPage: currentPage,
      canNavigate: false,
      reason: 'last_page',
    };
  }

  return {
    newPage: currentPage + 1,
    canNavigate: true,
  };
}

/**
 * 이전 페이지로 이동합니다.
 *
 * @param currentPage - 현재 페이지 번호
 * @param totalPages - 총 페이지 수
 * @returns 네비게이션 결과
 */
export function navigateToPreviousPage(
  currentPage: number,
  totalPages: number,
): PdfNavigationResult {
  if (!isValidPageNumber(currentPage, totalPages)) {
    return {
      newPage: currentPage,
      canNavigate: false,
      reason: 'invalid_page',
    };
  }

  if (currentPage <= 1) {
    return {
      newPage: currentPage,
      canNavigate: false,
      reason: 'first_page',
    };
  }

  return {
    newPage: currentPage - 1,
    canNavigate: true,
  };
}

/**
 * embed 태그용 PDF URL을 생성합니다.
 *
 * @param baseUrl - 기본 PDF URL
 * @param page - 페이지 번호
 * @param options - 추가 뷰어 옵션
 * @returns embed용 PDF URL
 */
export function buildPdfEmbedUrl(
  baseUrl: string,
  page: number = 1,
  options: {
    view?: 'FitH' | 'FitV' | 'Fit';
    zoom?: number;
    toolbar?: boolean;
    navpanes?: boolean;
  } = {},
): string {
  // blob: URL에 query를 붙이면 Chromium PDF embed가 빈 화면으로 뜸
  if (baseUrl.startsWith('blob:')) {
    return baseUrl;
  }

  const {
    view = 'FitH',
    zoom = 100,
    toolbar = false,
    navpanes = false,
  } = options;

  const params = new URLSearchParams();
  if (page > 1) params.set('page', page.toString());
  if (view) params.set('view', view);
  if (zoom !== 100) params.set('zoom', zoom.toString());
  if (!toolbar) params.set('toolbar', '0');
  if (!navpanes) params.set('navpanes', '0');

  const paramString = params.toString();
  return `${baseUrl}${paramString ? '?' + paramString : ''}`;
}

/**
 * PDF 네비게이션 상태를 확인합니다.
 *
 * @param currentPage - 현재 페이지
 * @param totalPages - 총 페이지 수
 * @returns 네비게이션 가능 상태
 */
export function getPdfNavigationState(currentPage: number, totalPages: number) {
  const isValidPage = isValidPageNumber(currentPage, totalPages);

  return {
    canGoToPrevious: isValidPage && currentPage > 1,
    canGoToNext: isValidPage && currentPage < totalPages,
    canGoToFirst: isValidPage && currentPage > 1,
    canGoToLast: isValidPage && currentPage < totalPages,
    isFirstPage: isValidPage && currentPage === 1,
    isLastPage: isValidPage && currentPage === totalPages,
    isValidPage,
    pageInfo: isValidPage
      ? `${currentPage} / ${totalPages}`
      : '유효하지 않은 페이지',
  };
}

/**
 * PDF 페이지 수 캐시를 클리어합니다.
 *
 * @param url - 특정 URL만 클리어 (없으면 전체 클리어)
 */
export function clearPdfPageCountCache(url?: string): void {
  if (url) {
    const cleanUrl = cleanPdfUrlForPageCount(url);
    pdfPageCountCache.delete(cleanUrl);
    console.log(`PDF 캐시 클리어됨: ${cleanUrl}`);
  } else {
    pdfPageCountCache.clear();
    console.log('모든 PDF 캐시 클리어됨');
  }
}

/**
 * PDF 파싱 진단 도구 - 문제 있는 PDF의 구조를 분석합니다.
 * 개발/디버깅 목적으로만 사용하세요.
 *
 * @param pdfUrl - 진단할 PDF URL
 * @returns 진단 결과
 */
export async function diagnosePdfStructure(pdfUrl: string): Promise<{
  fileSize: number;
  version: string | null;
  objectCount: number;
  pagesObjectCount: number;
  foundCounts: Array<{ count: number; method: string; context: string }>;
  rawSample: string;
  recommendation: string;
}> {
  console.log('=== PDF 구조 진단 시작 ===');

  try {
    const cleanUrl = cleanPdfUrlForPageCount(pdfUrl);
    const buffer = await downloadPdfBuffer(cleanUrl);
    const uint8Array = new Uint8Array(buffer);

    // 기본 정보 수집
    const fileSize = buffer.byteLength;
    console.log(`파일 크기: ${fileSize} bytes`);

    // 텍스트 추출 (처음 200KB)
    let rawText = '';
    const sampleSize = Math.min(200000, fileSize);
    for (let i = 0; i < sampleSize; i++) {
      const byte = uint8Array[i];
      if (
        (byte >= 32 && byte <= 126) ||
        byte === 9 ||
        byte === 10 ||
        byte === 13
      ) {
        rawText += String.fromCharCode(byte);
      } else {
        rawText += ' ';
      }
    }

    // PDF 버전 추출
    const versionMatch = rawText.match(/%PDF-(\d+\.\d+)/);
    const version = versionMatch ? versionMatch[1] : null;

    // 객체 개수 계산
    const objectMatches = rawText.match(/\d+ \d+ obj/g);
    const objectCount = objectMatches ? objectMatches.length : 0;

    // Pages 객체 개수
    const pagesMatches = rawText.match(/\/Type\s*\/Pages/g);
    const pagesObjectCount = pagesMatches ? pagesMatches.length : 0;

    // 모든 Count 값 찾기
    const allPatterns = [
      {
        regex: /\/Type\s*\/Pages[\s\S]*?\/Count\s+(\d+)/gi,
        method: 'Type/Pages',
      },
      { regex: /\/Pages[\s\S]*?\/Count\s+(\d+)/gi, method: 'Pages' },
      { regex: /\/Count\s+(\d+)/gi, method: 'Generic Count' },
      {
        regex: /<<[\s\S]*?\/Count\s+(\d+)[\s\S]*?>>/gi,
        method: 'Dictionary Count',
      },
    ];

    const foundCounts: Array<{
      count: number;
      method: string;
      context: string;
    }> = [];

    for (const pattern of allPatterns) {
      pattern.regex.lastIndex = 0;
      let match;
      while ((match = pattern.regex.exec(rawText)) !== null) {
        const count = parseInt(match[1], 10);
        if (count > 0 && count <= 10000) {
          foundCounts.push({
            count,
            method: pattern.method,
            context: match[0].substring(0, 150),
          });
        }
      }
    }

    // 추천사항 생성
    let recommendation = '';
    if (foundCounts.length === 0) {
      recommendation =
        '페이지 Count를 찾을 수 없습니다. PDF가 비표준 구조이거나 암호화되어 있을 수 있습니다.';
    } else if (foundCounts.filter((f) => f.count > 1).length === 0) {
      recommendation =
        '모든 Count가 1입니다. 실제 다중 페이지인지 PDF 뷰어로 확인해보세요.';
    } else {
      const uniqueCounts = Array.from(new Set(foundCounts.map((f) => f.count)));
      if (uniqueCounts.length > 1) {
        recommendation = `여러 다른 Count 값이 발견되었습니다: ${uniqueCounts.join(', ')}. 가장 신뢰할 만한 값을 선택해야 합니다.`;
      } else {
        recommendation = '정상적으로 페이지 수를 찾았습니다.';
      }
    }

    const result = {
      fileSize,
      version,
      objectCount,
      pagesObjectCount,
      foundCounts,
      rawSample: rawText.substring(0, 1000), // 처음 1000자 샘플
      recommendation,
    };

    console.log('=== 진단 결과 ===');
    console.log(`PDF 버전: ${version || '알 수 없음'}`);
    console.log(`객체 수: ${objectCount}`);
    console.log(`Pages 객체 수: ${pagesObjectCount}`);
    console.log(
      `발견된 Count 값들:`,
      foundCounts.map((f) => `${f.count} (${f.method})`),
    );
    console.log(`추천사항: ${recommendation}`);
    console.log('=== 진단 완료 ===');

    return result;
  } catch (error) {
    console.error('PDF 진단 실패:', error);
    throw error;
  }
}

/**
 * PDF 캐시 상태를 조회합니다.
 */
export function getPdfCacheInfo(): {
  cacheSize: number;
  cachedUrls: string[];
  totalCachedPages: number;
} {
  const cachedUrls = Array.from(pdfPageCountCache.keys());
  const totalCachedPages = Array.from(pdfPageCountCache.values()).reduce(
    (sum, pages) => sum + pages,
    0,
  );

  return {
    cacheSize: pdfPageCountCache.size,
    cachedUrls,
    totalCachedPages,
  };
}
