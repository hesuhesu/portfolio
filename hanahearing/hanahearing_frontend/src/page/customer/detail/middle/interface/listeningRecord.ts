export type CustomerListeningRecordFilter = 'ALL' | 'MONTH' | 'TODAY';

export type CustomerListeningRecordTab = 'ACTUAL' | 'PRACTICE';

export type GetCustomerListeningRecordApiForm = {
  filter?: CustomerListeningRecordFilter;
};

export type CustomerListeningRecordRound = {
  emaRoundId?: number | null;
  dailySequence: number;
  label: string;
  emaDate?: string | null;
  sendTime?: string | null;
  startAt?: string | null;
  endAt?: string | null;
  status: 'U' | 'A' | 'C';
  statusName: string;
};

export type CustomerListeningRecordDay = {
  emaDate: string;
  completedCount: number;
  rounds: CustomerListeningRecordRound[];
};

export type CustomerListeningRecordListResponse = {
  hasAppCode: boolean;
  tutorialEmaCompletedAt?: string | null;
  practice?: CustomerListeningRecordRound | null;
  practiceRounds?: CustomerListeningRecordRound[];
  days: CustomerListeningRecordDay[];
};

export type CustomerListeningRecordAnswerSummary = {
  questionId: number;
  questionCode: string;
  questionText: string;
  selectedItems: Array<{ itemId: number; text: string }>;
};

export type CustomerListeningRecordRoundDetailResponse = {
  emaId: number;
  dailySequence: number;
  emaDate: string;
  answers: CustomerListeningRecordAnswerSummary[];
  comment?: string | null;
  recordUrl?: string | null;
  commentRecordUrl?: string | null;
};

export const LISTENING_RECORD_FILTER_OPTIONS: Array<{
  value: CustomerListeningRecordFilter;
  label: string;
}> = [
  { value: 'ALL', label: '전체' },
  { value: 'MONTH', label: '당월' },
  { value: 'TODAY', label: '당일' },
];

export const LISTENING_RECORD_TAB_OPTIONS: Array<{
  value: CustomerListeningRecordTab;
  label: string;
}> = [
  { value: 'ACTUAL', label: '실전' },
  { value: 'PRACTICE', label: '연습' },
];
