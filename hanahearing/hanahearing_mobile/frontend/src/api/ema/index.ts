import { baseApi } from '@/common/utils/axiosConfig';

export interface SurveyAnswerPayload {
  questionId: number;
  selectedItemIds: number[];
}

export interface SurveyQuestionItem {
  itemId: number;
  text: string;
}

export interface SurveyQuestionBranch {
  nextQuestionId: number | null;
  isDefault: boolean;
  conditionType: string;
  priority: number | null;
  itemIds: number[];
}

export interface SurveyQuestion {
  questionId: number;
  code: string;
  text: string;
  isStart: boolean;
  isMultiResponse: boolean;
  items: SurveyQuestionItem[];
  branches: SurveyQuestionBranch[];
}

export interface SurveyQuestionsResponse {
  questions: SurveyQuestion[];
}

export interface StartSurveyResponse {
  dailySequence: number;
}

export interface SubmitSurveyResponse {
  emaId: number;
  earnedPoints: number;
  milestoneBonusPoints: number;
}

export interface EmaCommentSttResponse {
  text: string;
}

export interface SubmitSurveyPayload {
  dailySequence: number;
  answers: SurveyAnswerPayload[];
  comment?: string | null;
  /** 설문 구간 주변소음 녹음 */
  emaRecord?: Blob | File | null;
  /** 자유기술 음성 녹음 */
  emaCommentRecord?: Blob | File | null;
}

export interface EmaSummaryAnswer {
  questionId: number;
  questionCode: string;
  questionText: string;
  selectedItems: { itemId: number; text: string }[];
}

export interface EmaSummaryResponse {
  emaId: number;
  dailySequence: number;
  emaDate: string;
  answers: EmaSummaryAnswer[];
  comment?: string | null;
  commentRecordUrl?: string | null;
}

export interface EmaRoundDetailResponse {
  emaId: number;
  dailySequence: number;
  emaDate: string;
  sendTime: string | null;
  startAt: string | null;
  endAt: string | null;
  answers: EmaSummaryAnswer[];
}

export type EmaCalendarDayStatus = 'C' | 'P' | 'U';

export interface EmaCalendarDay {
  date: string;
  status: EmaCalendarDayStatus;
  statusName: string;
  completedRounds?: number;
}

export interface EmaCalendarResponse {
  yearMonth: string;
  days: EmaCalendarDay[];
}

export type EmaDailyRoundStatus = 'U' | 'A' | 'C';

export interface EmaDailyRound {
  dailySequence: number;
  sendTime: string | null;
  startAt: string | null;
  endAt: string | null;
  status: EmaDailyRoundStatus;
  statusName: string;
}

export interface EmaDailyResponse {
  emaDate: string;
  rounds: EmaDailyRound[];
}

/** EMA 설문 질문·선택지·분기 규칙 전체 조회 */
export async function getSurveyQuestionsApi(): Promise<SurveyQuestionsResponse> {
  const res = await baseApi.get<SurveyQuestionsResponse>(
    'api/ema/survey/questions',
  );
  return res.data;
}

/** EMA 기록 회차 시작 — dailySequence=0 이면 연습(0차) */
export async function postSurveyStartApi(
  dailySequence?: number,
): Promise<StartSurveyResponse> {
  const res = await baseApi.post<StartSurveyResponse>(
    'api/ema/survey/start',
    null,
    dailySequence != null ? { params: { dailySequence } } : undefined,
  );
  return res.data;
}

/** EMA 기록 응답 제출 */
export async function postSurveySubmitApi(
  payload: SubmitSurveyPayload,
): Promise<SubmitSurveyResponse> {
  const formData = new FormData();
  formData.append(
    'survey',
    new Blob(
      [
        JSON.stringify({
          dailySequence: payload.dailySequence,
          answers: payload.answers.map((answer) => ({
            questionId: answer.questionId,
            selectedItemIds: answer.selectedItemIds,
          })),
          comment: payload.comment ?? null,
        }),
      ],
      { type: 'application/json' },
    ),
  );

  if (payload.emaCommentRecord) {
    formData.append(
      'emaCommentRecord',
      payload.emaCommentRecord,
      'ema-comment.wav',
    );
  }

  if (payload.emaRecord) {
    formData.append('emaRecord', payload.emaRecord, 'ema-record.m4a');
  }

  const res = await baseApi.post<SubmitSurveyResponse>(
    'api/ema/survey/submit',
    formData,
    {
      headers: { 'Content-Type': 'multipart/form-data' },
    },
  );
  return res.data;
}

/** EMA 자유기술 STT 초안 → Haiku 텍스트 보정 (실패 시 입력 그대로 반환) */
export async function postEmaCommentRefineApi(
  transcript: string,
): Promise<EmaCommentSttResponse> {
  try {
    const res = await baseApi.post<EmaCommentSttResponse>(
      'api/ema/survey/comment/refine',
      { transcript },
    );
    return {
      text: res.data?.text?.trim() || transcript.trim(),
    };
  } catch {
    return { text: transcript.trim() };
  }
}

/** EMA 자유기술 음성 STT — 녹음 파일을 텍스트로 변환 */
export async function postEmaCommentSttApi(
  audio: Blob,
): Promise<EmaCommentSttResponse> {
  const formData = new FormData();
  formData.append('audio', audio, 'ema-comment.webm');

  const res = await baseApi.post<EmaCommentSttResponse>(
    'api/ema/survey/comment/stt',
    formData,
    {
      headers: { 'Content-Type': 'multipart/form-data' },
    },
  );
  return res.data;
}

/** EMA 기록 요약 조회 */
export async function getSurveySummaryApi(params: {
  dailySequence: number;
  emaDate: string;
}): Promise<EmaSummaryResponse> {
  const res = await baseApi.get<EmaSummaryResponse>('api/ema/survey/summary', {
    params,
  });
  return res.data;
}

/** EMA 월별 캘린더 조회 */
export async function getEmaCalendarApi(
  yearMonth: string,
): Promise<EmaCalendarResponse> {
  const res = await baseApi.get<EmaCalendarResponse>('api/ema/calendar', {
    params: { yearMonth },
  });
  return res.data;
}

/** EMA 일별 기록 현황 조회 */
export async function getEmaCalendarDailyApi(
  emaDate: string,
): Promise<EmaDailyResponse> {
  const res = await baseApi.get<EmaDailyResponse>('api/ema/calendar/daily', {
    params: { emaDate },
  });
  return res.data;
}

/** EMA 차수별 상세 기록 조회 — 회차 ID 기준 (딥링크 진입) */
export async function getEmaRoundDetailApi(
  emaRoundId: number,
): Promise<EmaRoundDetailResponse> {
  const res = await baseApi.get<EmaRoundDetailResponse>(
    'api/ema/calendar/daily/round',
    { params: { emaRoundId } },
  );
  return res.data;
}
