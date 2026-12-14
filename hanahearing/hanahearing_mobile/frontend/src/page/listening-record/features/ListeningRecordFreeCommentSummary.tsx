import type { FreeCommentSummary } from '../listeningRecordFreeCommentState';
import { resolveEmaFileUrl } from '../utils/resolveEmaFileUrl';

type ListeningRecordFreeCommentSummaryProps = {
  freeComment?: FreeCommentSummary | null;
  /** Q./A. 접두사 (요약 모달) */
  qaFormat?: boolean;
};

/** 완료·미리보기 — 자유기술 텍스트·음성 */
function ListeningRecordFreeCommentSummary({
  freeComment,
  qaFormat = false,
}: ListeningRecordFreeCommentSummaryProps) {
  const text = freeComment?.text?.trim();
  const audioSrc = resolveEmaFileUrl(freeComment?.audioUrl);

  if (!text && !audioSrc) {
    return null;
  }

  const q = (label: string) => (qaFormat ? `Q. ${label}` : label);
  const a = (value: string) => (qaFormat ? `A. ${value}` : value);

  return (
    <>
      <li>
        <span className="line_title">{q('추가 기록')}</span>
        <span className="line_result">{text ? a(text) : a('-')}</span>
      </li>
      {audioSrc ? (
        <li>
          <span className="line_title">{q('음성 기록')}</span>
          <span className="line_result">
            {qaFormat ? (
              <>
                A.{' '}
                <audio controls src={audioSrc} className="w-100" />
              </>
            ) : (
              <audio controls src={audioSrc} className="w-100" />
            )}
          </span>
        </li>
      ) : null}
    </>
  );
}

export default ListeningRecordFreeCommentSummary;
