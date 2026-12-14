import FileServerPreviewModalInner from '../file/FileServerPreviewModalInner';
import { ModalStateType } from '../modal/interface';
import { buildNoticeAttachmentFileUrl } from './noticeAttachmentPreview';

type HandleModal = (state: ModalStateType) => void;

export interface NoticeAttachmentPreviewFile {
  fileKey: string;
  fileOrgName: string;
}

/** 공지 첨부파일 미리보기 모달 열기 */
export function openNoticeAttachmentPreviewModal(
  handleModal: HandleModal,
  file: NoticeAttachmentPreviewFile,
  depth = 1,
) {
  handleModal({
    isOpen: true,
    type: '',
    className: 'my_modal modal_bill_spec',
    modalSize: 'xl',
    title: file.fileOrgName,
    depth,
    contents: (
      <FileServerPreviewModalInner
        fileUrl={buildNoticeAttachmentFileUrl(file.fileKey)}
        fileOrgName={file.fileOrgName}
      />
    ),
  });
}
