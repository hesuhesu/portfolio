import { isInAppWebView } from '@/common/utils/webViewSafeArea';

/** PDF 여부 — fileKey URL에는 확장자가 없어 원본 파일명으로 판별 */
export function isMyCarePdfDocument(
  fileOrgName: string | null | undefined,
): boolean {
  return fileOrgName?.toLowerCase().endsWith('.pdf') ?? false;
}

/** 앱 WebView PDF — 미리보기 미지원, 다운로드만 유도 */
export function isMyCarePdfDownloadOnlyInApp(
  fileOrgName: string | null | undefined,
): boolean {
  return isInAppWebView() && isMyCarePdfDocument(fileOrgName);
}
