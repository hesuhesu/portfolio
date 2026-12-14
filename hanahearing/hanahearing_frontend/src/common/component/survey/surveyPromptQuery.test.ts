import {
  hasFromSurveyPromptSearch,
  hasOpenPendingPickSearch,
  surveyAnswerPathWithPrompt,
  surveyInputPathWithPrompt,
  surveyManagementOpenPickPath,
} from './surveyPromptQuery';

describe('surveyPromptQuery', () => {
  describe('hasFromSurveyPromptSearch', () => {
    it('?fromSurveyPrompt=1 이면 true', () => {
      expect(hasFromSurveyPromptSearch('?fromSurveyPrompt=1')).toBe(true);
      expect(hasFromSurveyPromptSearch('?x=1&fromSurveyPrompt=1&y=2')).toBe(
        true,
      );
    });

    it('값이 다르면 false', () => {
      expect(hasFromSurveyPromptSearch('?fromSurveyPrompt=0')).toBe(false);
      expect(hasFromSurveyPromptSearch('')).toBe(false);
      expect(hasFromSurveyPromptSearch('?other=1')).toBe(false);
    });

    it('앞에 ? 없이 넘겨도 파싱된다', () => {
      expect(hasFromSurveyPromptSearch('fromSurveyPrompt=1')).toBe(true);
    });
  });

  describe('hasOpenPendingPickSearch', () => {
    it('?openPendingPick=1 이면 true', () => {
      expect(hasOpenPendingPickSearch('?openPendingPick=1')).toBe(true);
      expect(
        hasOpenPendingPickSearch('?fromSurveyPrompt=1&openPendingPick=1'),
      ).toBe(true);
    });

    it('없거나 값이 다르면 false', () => {
      expect(hasOpenPendingPickSearch('')).toBe(false);
      expect(hasOpenPendingPickSearch('?openPendingPick=0')).toBe(false);
    });
  });

  describe('경로 빌더', () => {
    it('surveyInputPathWithPrompt', () => {
      expect(surveyInputPathWithPrompt(42)).toBe(
        'board/survey/input/42?fromSurveyPrompt=1',
      );
    });

    it('surveyAnswerPathWithPrompt', () => {
      expect(surveyAnswerPathWithPrompt(7)).toBe(
        'board/survey/answer/7?fromSurveyPrompt=1',
      );
    });

    it('surveyManagementOpenPickPath', () => {
      expect(surveyManagementOpenPickPath()).toBe(
        'board/survey/management?fromSurveyPrompt=1&openPendingPick=1',
      );
    });
  });
});
