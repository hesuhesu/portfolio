import { useRef, useState } from 'react';
import useDownloadFile from '../../../../../../common/hooks/useDownloadFile';
import type { ServiceJourneyAttachmentRes } from '../../hooks/serviceJourney/useGetServiceJourney';
import {
  serviceJourneyAttachmentPublicUrl,
  splitServiceJourneyAttachmentsByPreviewType,
} from './view/serviceJourneyAttachmentView';

/** 보험·상품 파일업로더와 동일한 삭제 아이콘 (useFileUploaderDnd) */
const SERVICE_JOURNEY_ATTACH_REMOVE_ICON = `${process.env.PUBLIC_URL}/assets/icons/img-X.svg`;
/** hanahearingFile API 도메인 세그먼트 (downloadFileApi와 동일) */
const SERVICE_JOURNEY_FILE_DOMAIN = 'service_journey';

// DataTransfer(붙여넣기/드롭)에서 파일 목록 또는 image/* 항목을 첫 파일로 추출
function fileFromTransferData(data: DataTransfer | null): File | null {
  if (!data) {
    return null;
  }
  if (data.files?.length) {
    return data.files[0];
  }
  for (let i = 0; i < data.items.length; i++) {
    const item = data.items[i];
    if (item.kind === 'file') {
      const f = item.getAsFile();
      if (f) {
        return f;
      }
    }
    if (item.type.startsWith('image/')) {
      const f = item.getAsFile();
      if (f) {
        return f;
      }
    }
  }
  return null;
}

type ServiceJourneyChecklistAttachmentBlockProps = {
  fileInputId: string;
  itemAttachments: ServiceJourneyAttachmentRes[];
  canEditAttachments: boolean;
  isAttachmentPending: boolean;
  onPickFile: (file: File) => void;
  onDeleteAttachment: (attachmentId: number) => void;
};

// FILE_MIN_COUNT 항목 전용 첨부 렌더 블록
export default function ServiceJourneyChecklistAttachmentBlock({
  fileInputId,
  itemAttachments,
  canEditAttachments,
  isAttachmentPending,
  onPickFile,
  onDeleteAttachment,
}: ServiceJourneyChecklistAttachmentBlockProps) {
  const pasteTargetRef = useRef<HTMLDivElement>(null);
  const [pasteTargetFocused, setPasteTargetFocused] = useState(false);
  const [isDragOverDropZone, setIsDragOverDropZone] = useState(false);
  const { downloadFile } = useDownloadFile();
  const { imageAttachments, nonImageAttachments } =
    splitServiceJourneyAttachmentsByPreviewType(itemAttachments);

  const pasteEnabled = canEditAttachments && !isAttachmentPending;

  // 새 탭 열기 대신 Blob 저장 — txt 등이 브라우저 뷰어로 열리는 것 방지
  const downloadAttachment = (attachment: ServiceJourneyAttachmentRes) => {
    if (!attachment.fileKey) {
      return;
    }
    downloadFile(
      SERVICE_JOURNEY_FILE_DOMAIN,
      attachment.fileKey,
      attachment.originalFilename?.trim() || '첨부파일',
    );
  };

  return (
    <>
      <table className="table table-bordered my_table mw-unset mt-1px">
        <colgroup>
          <col style={{ width: '140px' }} />
          <col />
        </colgroup>
        <tbody>
          <tr className="borderline-top" style={{ height: 'auto' }}>
            <th className="align-top">사진첨부</th>
            <td className="p-5px align-top">
              {/* 포커스가 여기 있을 때만 Ctrl+V paste가 이 항목으로 올라감(메모 textarea와 충돌 없음) */}
              <div
                ref={pasteTargetRef}
                tabIndex={pasteEnabled ? 0 : -1}
                className="rounded"
                style={{
                  outline: 'none',
                  boxShadow: pasteTargetFocused
                    ? '0 0 0 2px rgba(13, 110, 253, 0.45)'
                    : undefined,
                }}
                title="이 영역을 한 번 클릭(또는 Tab으로 이동)한 뒤 Ctrl+V로 파일·이미지 붙여넣기"
                onFocus={() => setPasteTargetFocused(true)}
                onBlur={() => setPasteTargetFocused(false)}
                onMouseDown={(e) => {
                  if (!pasteEnabled) {
                    return;
                  }
                  const el = e.target as HTMLElement;
                  if (el.closest('button, a, input, [role="button"]')) {
                    return;
                  }
                  pasteTargetRef.current?.focus({ preventScroll: true });
                }}
                onPaste={(e) => {
                  if (!pasteEnabled) {
                    return;
                  }
                  const file = fileFromTransferData(e.clipboardData);
                  if (!file) {
                    return;
                  }
                  e.preventDefault();
                  e.stopPropagation();
                  onPickFile(file);
                }}
              >
                <div className="d-flex align-items-center gap-5px">
                  {/* 퍼블과 동일한 button 마크업 — 파일 선택은 숨김 input에 위임 */}
                  <input
                    type="file"
                    id={fileInputId}
                    className="d-none"
                    disabled={!canEditAttachments || isAttachmentPending}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      e.target.value = '';
                      if (!file) {
                        return;
                      }
                      onPickFile(file);
                    }}
                  />
                  <button
                    type="button"
                    className="btn btn-light color-2 w-80px btn_sm"
                    disabled={!canEditAttachments || isAttachmentPending}
                    onClick={() => {
                      document.getElementById(fileInputId)?.click();
                    }}
                  >
                    첨부파일
                  </button>
                  <button
                    type="button"
                    className="btn btn-light color-3 w-35px btn_sm"
                    disabled={!canEditAttachments || isAttachmentPending}
                    onClick={() => {
                      document.getElementById(fileInputId)?.click();
                    }}
                  >
                    +
                  </button>
                  {/* + 버튼 옆 고정 드롭존: 파일 한 건 드롭 시 즉시 업로드 */}
                  <div
                    className={`small px-2 rounded border ${
                      isDragOverDropZone
                        ? 'border-primary bg-primary-subtle text-primary'
                        : 'border-secondary-subtle text-muted'
                    }`}
                    style={{
                      height: 31,
                      minWidth: 220,
                      width: '100%',
                      flex: '1 1 auto',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      userSelect: 'none',
                      cursor: pasteEnabled ? 'copy' : 'not-allowed',
                    }}
                    title="파일을 여기로 끌어놓아 첨부"
                    onDragEnter={(e) => {
                      if (!pasteEnabled) {
                        return;
                      }
                      e.preventDefault();
                      e.stopPropagation();
                      setIsDragOverDropZone(true);
                    }}
                    onDragOver={(e) => {
                      if (!pasteEnabled) {
                        return;
                      }
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    onDragLeave={(e) => {
                      if (!pasteEnabled) {
                        return;
                      }
                      e.preventDefault();
                      e.stopPropagation();
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                        setIsDragOverDropZone(false);
                      }
                    }}
                    onDrop={(e) => {
                      if (!pasteEnabled) {
                        return;
                      }
                      e.preventDefault();
                      e.stopPropagation();
                      setIsDragOverDropZone(false);
                      const file = fileFromTransferData(e.dataTransfer);
                      if (!file) {
                        return;
                      }
                      onPickFile(file);
                    }}
                  >
                    드래그하여 첨부
                  </div>
                </div>
                {itemAttachments.length > 0 ? (
                  <div
                    className="d-flex flex-column gap-2 mt-5px w-100"
                    style={{ maxWidth: 620 }}
                  >
                    {nonImageAttachments.length > 0 ? (
                      <div
                        className="border rounded px-2 py-1 bg-white small text-start"
                        style={{
                          maxHeight: '7.5rem',
                          overflowY: 'auto',
                        }}
                      >
                        {nonImageAttachments.map((attachment, idx) => (
                          <div
                            key={attachment.attachmentId}
                            className={`d-flex align-items-center justify-content-between gap-2 py-1 ${
                              idx < nonImageAttachments.length - 1
                                ? 'border-bottom border-light'
                                : ''
                            }`}
                          >
                            {attachment.fileKey ? (
                              <button
                                type="button"
                                className="btn btn-link p-0 border-0 text-truncate flex-grow-1 link-underline justify-content-start"
                                title={attachment.originalFilename ?? undefined}
                                onClick={() => downloadAttachment(attachment)}
                              >
                                {attachment.originalFilename ?? '파일'}
                              </button>
                            ) : (
                              <span
                                className="text-truncate flex-grow-1 text-muted"
                                title={attachment.originalFilename ?? undefined}
                              >
                                {attachment.originalFilename ?? '파일'}
                              </span>
                            )}
                            <button
                              type="button"
                              className="btn btn-link p-0 border-0 flex-shrink-0 lh-1"
                              disabled={
                                !canEditAttachments || isAttachmentPending
                              }
                              title="삭제"
                              onClick={() =>
                                onDeleteAttachment(attachment.attachmentId)
                              }
                            >
                              <img
                                src={SERVICE_JOURNEY_ATTACH_REMOVE_ICON}
                                alt=""
                                width={16}
                                height={16}
                              />
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : null}
                    {imageAttachments.length > 0 ? (
                      <div
                        className="w-100"
                        style={{
                          // 퍼블 img_scroller(높이 고정)과 동일한 미리보기 슬롯 — 전역 .scroll_img/.img_scroller 의존 제거
                          height: 130,
                          maxWidth: 620,
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          className="d-flex align-items-center gap-2 h-100"
                          style={{
                            overflowX: 'auto',
                            overflowY: 'hidden',
                            paddingBottom: 4,
                          }}
                        >
                          {imageAttachments.map((attachment) => (
                            <div
                              key={attachment.attachmentId}
                              className="file-uploader-dnd-img-wrapper flex-shrink-0"
                              style={{
                                width: 124,
                                height: 124,
                              }}
                            >
                              {/* 썸네일 클릭 시 파일 저장(삭제 X는 별도 오버레이) */}
                              <button
                                type="button"
                                className="p-0 border-0 bg-transparent w-100 h-100"
                                style={{ display: 'block', lineHeight: 0 }}
                                title="다운로드"
                                onClick={() => downloadAttachment(attachment)}
                              >
                                <img
                                  src={serviceJourneyAttachmentPublicUrl(
                                    attachment.fileKey,
                                  )}
                                  alt=""
                                  style={{
                                    display: 'block',
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'contain',
                                    pointerEvents: 'none',
                                  }}
                                />
                              </button>
                              <img
                                src={SERVICE_JOURNEY_ATTACH_REMOVE_ICON}
                                alt=""
                                className={`file-uploader-dnd-close-btn ${
                                  !canEditAttachments || isAttachmentPending
                                    ? 'pe-none opacity-50'
                                    : ''
                                }`}
                                role="button"
                                style={{
                                  width: 16,
                                  height: 16,
                                  objectFit: 'contain',
                                }}
                                onClick={(e) => {
                                  e.preventDefault();
                                  if (
                                    !canEditAttachments ||
                                    isAttachmentPending
                                  ) {
                                    return;
                                  }
                                  onDeleteAttachment(attachment.attachmentId);
                                }}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div className="divider mt-5px mb-5px" />
    </>
  );
}
