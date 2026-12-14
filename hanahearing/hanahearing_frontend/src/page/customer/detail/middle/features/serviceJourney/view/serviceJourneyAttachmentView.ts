import type { ServiceJourneyAttachmentRes } from '../../../hooks/serviceJourney/useGetServiceJourney';

export const JOURNEY_RULE_FILE_MIN_COUNT = 'FILE_MIN_COUNT';

const SJ_IMAGE_EXT_PATTERN = /\.(png|jpe?g|gif|webp|bmp|svg)$/i;

// 파일명·URL 기준으로 이미지 미리보기 가능 여부를 판별
export function serviceJourneyAttachmentLooksLikeImage(
  attachment: ServiceJourneyAttachmentRes,
): boolean {
  const name = (attachment.originalFilename ?? '').trim().toLowerCase();
  if (SJ_IMAGE_EXT_PATTERN.test(name)) {
    return true;
  }

  // URL이 키 기반일 수 있어 쿼리스트링/해시 포함 확장자까지 보정
  const url = (attachment.fileUrl ?? '').toLowerCase();
  return /\.(png|jpe?g|gif|webp|bmp|svg)([?#]|$)/.test(url);
}

// 응답 fileUrl은 디렉터리 경로이므로 공개 URL을 fileKey로 조합
export function serviceJourneyAttachmentPublicUrl(
  fileKey: string | null | undefined,
): string {
  if (!fileKey) {
    return '';
  }
  const base = (process.env.REACT_APP_SERVER_URL ?? '').replace(/\/$/, '');
  return `${base}/hanahearingFile/service_journey/${encodeURIComponent(fileKey)}`;
}

export function splitServiceJourneyAttachmentsByPreviewType(
  attachments: ServiceJourneyAttachmentRes[],
): {
  imageAttachments: ServiceJourneyAttachmentRes[];
  nonImageAttachments: ServiceJourneyAttachmentRes[];
} {
  const imageAttachments = attachments.filter(
    (attachment) =>
      serviceJourneyAttachmentLooksLikeImage(attachment) &&
      !!attachment.fileKey,
  );
  const nonImageAttachments = attachments.filter(
    (attachment) =>
      !(
        serviceJourneyAttachmentLooksLikeImage(attachment) &&
        !!attachment.fileKey
      ),
  );
  return { imageAttachments, nonImageAttachments };
}
