/** application.yml consultation.stt.max-file-bytes 기본값과 동일하게 유지 */
export const CONSULTATION_STT_MAX_FILE_BYTES = 524_288_000;

export function formatConsultationSttMaxFileSizeMb(): string {
  return `${(CONSULTATION_STT_MAX_FILE_BYTES / (1024 * 1024)).toFixed(0)}MB`;
}
