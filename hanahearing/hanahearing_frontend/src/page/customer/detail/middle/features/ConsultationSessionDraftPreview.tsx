import React, { useState } from 'react';

type SessionDraftPreviewPanelProps = {
  text: string;
  onClose?: () => void;
};

export function SessionDraftPreviewPanel({
  text,
  onClose,
}: SessionDraftPreviewPanelProps) {
  return (
    <aside className="consultation-session-draft-preview">
      <div className="consultation-session-draft-preview__head">
        <span className="f-medium">임시 저장 내용</span>
        {onClose && (
          <button
            type="button"
            className="btn btn-link btn-sm p-0 text-decoration-none color-555"
            onClick={onClose}
          >
            접기
          </button>
        )}
      </div>
      <div className="consultation-session-draft-preview__body">{text}</div>
    </aside>
  );
}

type RecordingDraftOverwriteConfirmProps = {
  draftText: string;
};

export function RecordingDraftOverwriteConfirm({
  draftText,
}: RecordingDraftOverwriteConfirmProps) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
    <div className="consultation-draft-confirm">
      <div className="consultation-draft-confirm__main">
        <p className="mb-8px">
          이전 녹음/입력 임시 저장 내용이 있습니다. 새 녹음을 시작하면 임시
          저장이 삭제됩니다. 계속하시겠습니까?
        </p>
        {draftText.trim() && (
          <button
            type="button"
            className="btn btn-link btn-sm p-0 text-decoration-underline"
            onClick={() => setIsPreviewOpen((prev) => !prev)}
          >
            {isPreviewOpen ? '임시저장내용 접기' : '임시저장내용 보기'}
          </button>
        )}
      </div>
      {isPreviewOpen && draftText.trim() && (
        <div className="consultation-draft-confirm__preview">
          <SessionDraftPreviewPanel
            text={draftText}
            onClose={() => setIsPreviewOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
