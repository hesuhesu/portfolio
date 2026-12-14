import { getV1StudentResultBdgPdfViewApi } from '../../api/student_audit_management';
import { PostV1StudentResultSelectSaveFormInfo } from '../../interface/student_audit_management';

// toastFn: (msg: { string: string; type: number }) => void;
export async function downloadPdfById(
  item: PostV1StudentResultSelectSaveFormInfo,
  toastFn?: (msg: { string: string; type: number }) => void,
): Promise<void> {
  const pdfId = item?.PDF_ID ?? null;
  if (!pdfId) {
    console.warn('pdfId가 유효하지 않습니다.');
    return;
  }

  try {
    const cleanedPdfId = pdfId.trim().endsWith('.pdf')
      ? pdfId.trim().replace(/\.pdf$/i, '')
      : pdfId.trim();

    const blob = await getV1StudentResultBdgPdfViewApi(cleanedPdfId);

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download =
      `${item.GYM_USER_NAME}_` +
      `${Number(item.RESULT_DAN) !== 0 ? item.RESULT_DAN + '단_' : ''}` +
      `${Number(item.RESULT_POOM) !== 0 ? item.RESULT_POOM + '품_' : ''}` +
      `${item.RESULT_GEUB + '급'}_승급증.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.error('PDF 다운로드 실패:', err);
    if (toastFn) {
      toastFn({
        string: String(err),
        type: 1,
      });
    }
  }
}
