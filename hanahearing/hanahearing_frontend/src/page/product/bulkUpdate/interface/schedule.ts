import dayjs from 'dayjs';

/** 예약일시 폼 공통 필드 (등록 모달·수정 카드) */
export type BulkUpdateScheduleFields = {
  scheduleDate: string;
  scheduleHour: string;
  scheduleMinute: string;
};

/** date+시+분 → LocalDateTime 문자열 */
export function buildScheduledAt(form: BulkUpdateScheduleFields): string {
  return `${form.scheduleDate}T${form.scheduleHour}:${form.scheduleMinute}:00`;
}

/** 예약일시 폼 검증. 통과 시 null, 실패 시 메시지 */
export function getScheduleFormValidationError(
  form: BulkUpdateScheduleFields,
): string | null {
  if (!form.scheduleDate) {
    return '예약 일시를 선택해주세요.';
  }
  // 현재보다 이후여야 함 (과거·현재 시점 저장 방지)
  if (!dayjs(buildScheduledAt(form)).isAfter(dayjs())) {
    return '예약일시는 현재보다 미래여야 합니다.';
  }
  return null;
}
