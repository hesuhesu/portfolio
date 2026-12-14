import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { FileInfo, InsuranceAccessoryDetailRes } from '../model';

interface ModalOptions {
  isOpen: boolean;
  title: string;
  contents: string;
  type: 'warning' | 'error';
}

// 우측 체크 파일만 모아 ZIP으로 내려받는다.
export const downloadSelectedAccessoryFilesZip = async (
  insuranceDetail: InsuranceAccessoryDetailRes,
  checkedFileKeys: string[],
  handleModal: (options: ModalOptions) => void,
) => {
  const normalizeFiles = (
    value: FileInfo[] | FileInfo | undefined,
  ): FileInfo[] => {
    if (Array.isArray(value)) return value;
    if (value?.fileKey) return [value];
    return [];
  };

  const fileEntries: Array<{ fileKey: string; fileOrgName: string }> = [
    ...normalizeFiles(insuranceDetail.prescriptionFile),
    ...normalizeFiles(insuranceDetail.prescriptionTestFile),
    ...normalizeFiles(insuranceDetail.paymentReceiptFile),
    ...normalizeFiles(insuranceDetail.taxInvoiceFile),
    ...normalizeFiles(insuranceDetail.hearingAidBarcodeFile),
    ...normalizeFiles(insuranceDetail.identificationFile),
    ...normalizeFiles(insuranceDetail.inspectionConfirmationFile),
    ...normalizeFiles(insuranceDetail.otherDocumentsFile),
    ...normalizeFiles(insuranceDetail.paymentClaimFile),
    ...normalizeFiles(insuranceDetail.standardContractFile),
    ...normalizeFiles(insuranceDetail.authorizationFile),
  ]
    .filter((item): item is FileInfo => !!item?.fileKey)
    .filter((item) => checkedFileKeys.includes(item.fileKey))
    .map((item) => ({
      fileKey: item.fileKey,
      fileOrgName: item.fileOrgName || `${item.fileKey}.pdf`,
    }));

  if (fileEntries.length === 0) {
    handleModal({
      isOpen: true,
      title: '알림',
      contents: '다운로드할 선택항목 파일이 없습니다.',
      type: 'warning',
    });
    return;
  }

  try {
    const zip = new JSZip();
    for (const [index, entry] of fileEntries.entries()) {
      const fileUrl = `${process.env.REACT_APP_FILE_SERVER_URL}/insurance_accessory/${entry.fileKey}`;
      const res = await fetch(fileUrl);
      if (!res.ok) {
        throw new Error('선택 파일 다운로드에 실패했습니다.');
      }
      const blob = await res.blob();
      const safeName = `${String(index + 1).padStart(2, '0')}_${entry.fileOrgName}`;
      zip.file(safeName, blob);
    }

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    saveAs(zipBlob, '보청기_구입_급여_청구.zip');
  } catch {
    handleModal({
      isOpen: true,
      title: '오류',
      contents: '선택항목 ZIP 다운로드 중 문제가 발생했습니다.',
      type: 'error',
    });
  }
};
