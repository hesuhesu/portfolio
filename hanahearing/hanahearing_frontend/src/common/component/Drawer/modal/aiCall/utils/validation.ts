import dayjs from 'dayjs';
import type { AICallPageItem, AICallPageDraftState } from '../interface';

/** 현재 페이지 타입별 필수값 검증, 빈 문자열이면 통과. */
export const validateCurrentPage = (
  currentPage: AICallPageItem | null,
  currentState: AICallPageDraftState | null,
): string => {
  if (!currentPage || !currentState) {
    return '페이지 데이터를 불러오는 중입니다.';
  }
  if (!currentState.resolvedCustomerId) {
    return '고객을 선택해주세요.';
  }
  if (currentPage.type === 'reservation') {
    const startAt = currentState.reserveDraft.reserveAt;
    const endAt = currentState.reserveDraft.reserveEndAt;
    if (!startAt || !endAt) {
      return '예약 일시를 입력해주세요.';
    }
    if (dayjs(startAt).isAfter(dayjs(endAt))) {
      return '예약 종료 일시는 시작 일시 이후여야 합니다.';
    }
    const purpose = currentState.reserveDraft.purpose;
    if (purpose == null || purpose < 1 || purpose > 11) {
      return '예약 목적을 선택해주세요.';
    }
    return '';
  }

  if (!currentState.consultationDraft.consultationDate) {
    return '상담 일시를 입력해주세요.';
  }
  if (!currentState.consultationDraft.title?.trim()) {
    return '상담 제목을 작성해주세요.';
  }
  const hearingAidInfoId =
    currentState.consultationDraft.hearingAidInfoId ||
    (currentState.reserveDraft.hearingAidIdList ?? []).join('|');
  if (!hearingAidInfoId) {
    return '보청기 정보를 선택해주세요.';
  }
  return '';
};
