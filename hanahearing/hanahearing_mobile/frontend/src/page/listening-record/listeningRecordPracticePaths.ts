/** 청취 기록 연습 라우트 — 온보딩 vs 로그인 후 */
export type ListeningRecordPracticeMode = 'onboarding' | 'loggedIn';

/** 연습(0차) dailySequence — start/submit 모두 0으로 호출 */
export const PRACTICE_DAILY_SEQUENCE = 0;

export const LISTENING_RECORD_PRACTICE_PATHS = {
  onboarding: {
    practice: 'login/listening-record',
    freeComment: 'login/listening-record/free-comment',
    complete: 'login/listening-record/complete',
    firstBack: 'login',
  },
  loggedIn: {
    practice: 'home/listening-record/practice',
    freeComment: 'home/listening-record/practice/free-comment',
    complete: 'home/listening-record/practice/complete',
    firstBack: 'home/listening-record',
  },
} as const satisfies Record<
  ListeningRecordPracticeMode,
  { practice: string; freeComment: string; complete: string; firstBack: string }
>;
