import type { SurveyAnswer } from './utils/surveyBranch';
import type { ListeningRecordPracticeMode } from './listeningRecordPracticePaths';

/** 완료 화면에 표시할 자유기술 요약 */
export type FreeCommentSummary = {
  text?: string | null;
  audioUrl?: string | null;
};

/** 자유기술 페이지로 전달하는 라우트 state */
export type FreeCommentLocationState = {
  answers: SurveyAnswer[];
  dailySequence?: number | null;
  returnTo: string;
  flow: 'survey' | 'practice';
  practiceMode?: ListeningRecordPracticeMode;
  resumeAnswers?: SurveyAnswer[];
  sessionId?: string | null;
};
