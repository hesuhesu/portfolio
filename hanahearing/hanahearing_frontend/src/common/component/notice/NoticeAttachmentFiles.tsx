import React from 'react';
import { useModal } from '../../hooks/useModal';
import { downloadFileAsBlob } from '../../../page/board/announcement/utils/downloadFileAsBlob';
import {
  buildNoticeAttachmentFileUrl,
  isPreviewableNoticeAttachment,
} from './noticeAttachmentPreview';
import { openNoticeAttachmentPreviewModal } from './openNoticeAttachmentPreviewModal';

export interface NoticeAttachmentFileItem {
  fileKey: string;
  fileOrgName: string;
}

interface Props {
  files: NoticeAttachmentFileItem[];
  /** 미리보기 모달 depth — 공지 팝업(1) 위에서는 2 */
  previewModalDepth?: number;
}

/** 공지 첨부파일 목록(다운로드·미리보기) */
export function NoticeAttachmentFiles({ files, previewModalDepth = 1 }: Props) {
  const { handleModal } = useModal();

  return (
    <>
      {files.map((item) => (
        <div
          key={item.fileKey}
          className="d-flex align-items-center flex-nowrap"
        >
          <a
            className="link-underline text-nowrap"
            onClick={() =>
              downloadFileAsBlob(
                buildNoticeAttachmentFileUrl(item.fileKey),
                item.fileOrgName,
              )
            }
          >
            {item.fileOrgName}
          </a>
          {isPreviewableNoticeAttachment(item.fileOrgName) && (
            <button
              type="button"
              className="btn btn-primary w-105px btn_xs ms-5px flex-shrink-0"
              onClick={() =>
                openNoticeAttachmentPreviewModal(
                  handleModal,
                  item,
                  previewModalDepth,
                )
              }
            >
              미리보기
            </button>
          )}
        </div>
      ))}
    </>
  );
}
