/**
 * 레거시 location.state (답변 수정 → 입력 등).
 * 모달 필수 설문 플로우는 `surveyPromptQuery.ts`의 `?fromSurveyPrompt=1`가 정본이다.
 */
export type SurveyInputFromPromptLocationState = {
  fromSurveyPromptModal?: boolean;
};
