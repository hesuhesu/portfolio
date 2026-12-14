import React, { useEffect, useMemo, useRef, useState } from 'react';
import useFileUploaderDnd from '../../../../../common/component/file/useFileUploaderDnd';
import { FileType } from '../../../../../common/types/file';
import {
  FileInfo,
  InsuranceAccessoryDetailRes,
  InsuranceDeviceDetailRes,
} from '../../model';

type InsuranceDetailType =
  | InsuranceAccessoryDetailRes
  | InsuranceDeviceDetailRes
  | undefined;

interface UploaderSectionProps {
  fileDomain: 'insurance_accessory' | 'insurance_device';
  insuranceDetail: InsuranceDetailType;
  tabkey: string;
  tabKeyName: Record<string, string>;
  uploadMode: 'append' | 'replace';
  allowMultiple: boolean;
  onDeleteFile: (fileKey?: string) => void;
  onUploadFile: (files: File[]) => void;
  onReplaceFile: (files: File[]) => void;
  /** 미리보기/목록에서 선택된 fileKey — 출력 버튼 등 부모와 동기화 */
  onViewerFileKeyChange?: (fileKey: string | undefined) => void;
}

const getFileListByTabKey = (
  detail: InsuranceDetailType,
  tabKey: string,
  tabKeyName: Record<string, string>,
): FileType[] => {
  if (!detail) return [];

  if (tabKey in tabKeyName) {
    const detailRecord = detail as unknown as Record<
      string,
      FileInfo | FileInfo[] | undefined
    >;
    const fileValue = detailRecord[tabKey];
    const fileInfos = Array.isArray(fileValue)
      ? fileValue
      : fileValue?.fileKey
        ? [fileValue]
        : [];
    if (fileInfos.length > 0) {
      return fileInfos.map(
        (fileInfo) =>
          ({
            fileKey: fileInfo.fileKey,
            fileUrl: fileInfo.fileUrl,
            fileOrgName: fileInfo.fileOrgName,
            fileType: '',
          }) as FileType,
      );
    }
  }

  return [];
};

export const UploaderSection = React.memo(
  ({
    fileDomain,
    insuranceDetail,
    tabkey,
    tabKeyName,
    uploadMode,
    allowMultiple,
    onDeleteFile,
    onUploadFile,
    onReplaceFile,
    onViewerFileKeyChange,
  }: UploaderSectionProps) => {
    const currentFiles = useMemo(
      () => getFileListByTabKey(insuranceDetail, tabkey, tabKeyName),
      [insuranceDetail, tabkey, tabKeyName],
    );
    const [selectedFileKey, setSelectedFileKey] = useState<string>();
    const lastUploadFingerprintRef = useRef<string>('');

    useEffect(() => {
      const firstFileKey = currentFiles[0]?.fileKey;
      if (!firstFileKey) {
        setSelectedFileKey(undefined);
        return;
      }

      // 파일 목록이 바뀌어도 선택값이 유효하면 유지하고, 아니면 첫 파일로 보정한다.
      const hasSelected = currentFiles.some(
        (file) => file.fileKey === selectedFileKey,
      );
      if (!hasSelected) {
        setSelectedFileKey(firstFileKey);
      }
    }, [currentFiles, selectedFileKey]);

    useEffect(() => {
      onViewerFileKeyChange?.(selectedFileKey);
    }, [selectedFileKey, onViewerFileKeyChange]);

    const { Uploader, pdfNavigation, files } = useFileUploaderDnd({
      fileDomain,
      fileList: currentFiles,
      selectedFileKey,
      multiple: allowMultiple,
      accept: 'pdf/*',
      width: 793,
      height: 1120,
      // DnD 훅은 삭제 시 index를 넘기므로, index -> fileKey 매핑으로 단건 삭제를 보장한다.
      onDeleteCallback: (idx) =>
        onDeleteFile(currentFiles[Number(idx)]?.fileKey),
    });

    useEffect(() => {
      const uploadedFiles = files.filter(
        (item): item is File => item instanceof File,
      );
      if (uploadedFiles.length === 0) {
        // 업로드 큐가 비면 fingerprint를 초기화해 같은 파일 재업로드를 허용한다.
        lastUploadFingerprintRef.current = '';
        return;
      }

      // DnD 이벤트가 중복 반영되더라도 동일 배치 업로드는 1회만 실행한다.
      const uploadFingerprint = uploadedFiles
        .map((file) => `${file.name}:${file.size}:${file.lastModified}`)
        .join('|');
      if (lastUploadFingerprintRef.current === uploadFingerprint) {
        return;
      }
      lastUploadFingerprintRef.current = uploadFingerprint;

      // ButtonA는 기존 파일 존재 여부와 무관하게 append 업로드로 누적한다.
      if (uploadMode === 'append') {
        onUploadFile(uploadedFiles);
        return;
      }

      // ButtonB는 단건 정책을 유지하므로, 기존 파일이 있으면 replace로 교체한다.
      if (currentFiles.length > 0) {
        onReplaceFile([uploadedFiles[0]]);
      } else {
        onUploadFile([uploadedFiles[0]]);
      }
    }, [files, currentFiles.length, uploadMode, onUploadFile, onReplaceFile]);

    return (
      <>
        <div className="document-wrapper mt-15px mb-20px">
          <div className="document_upload_area med-file">
            <Uploader />
          </div>
        </div>
        {uploadMode === 'append' && currentFiles.length > 0 && (
          <div
            className="d-flex flex-column gap-1 mb-10px overflow-auto pe-1"
            style={{ maxHeight: '156px' }}
          >
            {currentFiles.map((file) => (
              <div
                key={file.fileKey}
                className={`d-flex align-items-center justify-content-between border rounded px-2 py-1 ${
                  selectedFileKey === file.fileKey
                    ? 'border-primary bg-light'
                    : ''
                }`}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedFileKey(file.fileKey)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedFileKey(file.fileKey);
                  }
                }}
              >
                <span className="text-truncate me-2">{file.fileOrgName}</span>
                <img
                  src={process.env.PUBLIC_URL + '/assets/icons/img-X.svg'}
                  alt="파일 삭제"
                  role="button"
                  aria-label={`${file.fileOrgName} 삭제`}
                  className="file-uploader-dnd-close-btn"
                  style={{ position: 'static' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteFile(file.fileKey);
                  }}
                />
              </div>
            ))}
          </div>
        )}

        <div className="row mt-25px">
          <div className="col-4"></div>
          <div className="col-4">
            <div className="pagination-container">
              {pdfNavigation.getTotalPages() > 1 && (
                <ul>
                  <li
                    className={`pg_nav ${pdfNavigation.canGoPrevious() ? '' : 'disabled'}`}
                    onClick={pdfNavigation.goToPreviousPage}
                  >
                    <img
                      src={
                        process.env.PUBLIC_URL +
                        `/assets/icons/pg_prev${pdfNavigation.canGoPrevious() ? '' : '_disabled'}.png`
                      }
                      alt="Previous Page"
                      className=""
                    />
                  </li>
                  <li className="med-list">
                    <span>{pdfNavigation.getCurrentPage()}</span>/
                    <span>{pdfNavigation.getTotalPages()}</span>
                  </li>
                  <li
                    className={`pg_nav ${pdfNavigation.canGoNext() ? '' : 'disabled'}`}
                    onClick={pdfNavigation.goToNextPage}
                  >
                    <img
                      src={
                        process.env.PUBLIC_URL +
                        `/assets/icons/pg_next${pdfNavigation.canGoNext() ? '' : '_disabled'}.png`
                      }
                      alt="Next Page"
                      className=""
                    />
                  </li>
                </ul>
              )}
            </div>
          </div>
        </div>
      </>
    );
  },
);
