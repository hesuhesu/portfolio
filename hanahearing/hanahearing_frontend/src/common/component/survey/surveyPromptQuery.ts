/** 필수 설문 모달 경로만 URL 쿼리로 구분 (메뉴 진입과 분리) */

export const SURVEY_FROM_PROMPT_QUERY = 'fromSurveyPrompt';
export const SURVEY_OPEN_PENDING_PICK_QUERY = 'openPendingPick';
export const SURVEY_PROMPT_FLAG_VALUE = '1';

function parseSearch(search: string): URLSearchParams {
  const s = search.startsWith('?') ? search.slice(1) : search;
  return new URLSearchParams(s);
}

/** 모달 게이트에서 온 설문 입력·조회·연쇄 플로우 여부 */
export function hasFromSurveyPromptSearch(search: string): boolean {
  return (
    parseSearch(search).get(SURVEY_FROM_PROMPT_QUERY) ===
    SURVEY_PROMPT_FLAG_VALUE
  );
}

/** 제출 직후 남은 미참여 안내용 선택 모달 트리거 */
export function hasOpenPendingPickSearch(search: string): boolean {
  return (
    parseSearch(search).get(SURVEY_OPEN_PENDING_PICK_QUERY) ===
    SURVEY_PROMPT_FLAG_VALUE
  );
}

export function surveyInputPathWithPrompt(surveyId: number): string {
  return `board/survey/input/${surveyId}?${SURVEY_FROM_PROMPT_QUERY}=${SURVEY_PROMPT_FLAG_VALUE}`;
}

export function surveyAnswerPathWithPrompt(surveyId: number): string {
  return `board/survey/answer/${surveyId}?${SURVEY_FROM_PROMPT_QUERY}=${SURVEY_PROMPT_FLAG_VALUE}`;
}

/** 제출 후 남은 설문 선택 모달 — 가맹 목록 경로 */
export function surveyManagementOpenPickPath(): string {
  return `board/survey/management?${SURVEY_FROM_PROMPT_QUERY}=${SURVEY_PROMPT_FLAG_VALUE}&${SURVEY_OPEN_PENDING_PICK_QUERY}=${SURVEY_PROMPT_FLAG_VALUE}`;
}
