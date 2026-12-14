import type {
  SurveyQuestion,
  SurveyQuestionBranch,
} from '@/api/ema';

export type SurveyAnswer = {
  questionId: number;
  selectedItemIds: number[];
};

/** 자유기술 — 현재 플로우에서 제외 */
export const EXCLUDED_SURVEY_QUESTION_CODES = new Set(['F1']);

/** /survey/questions API의 isMultiResponse 기준 */
export function isMultiSelectQuestion(question: SurveyQuestion): boolean {
  return question.isMultiResponse === true;
}

/** questionId → 질문 맵 (F1 등 제외) */
export function buildQuestionMap(
  questions: SurveyQuestion[],
): Map<number, SurveyQuestion> {
  return new Map(
    questions
      .filter((q) => !EXCLUDED_SURVEY_QUESTION_CODES.has(q.code))
      .map((q) => [q.questionId, q]),
  );
}

/** isStart=true 시작 질문 */
export function findStartQuestion(
  questions: SurveyQuestion[],
): SurveyQuestion | undefined {
  return questions.find(
    (q) => q.isStart && !EXCLUDED_SURVEY_QUESTION_CODES.has(q.code),
  );
}

function matchesCondition(
  selectedItemIds: Set<number>,
  condItemIds: number[],
  conditionType: string,
): boolean {
  if (conditionType === 'ANY') {
    return condItemIds.some((id) => selectedItemIds.has(id));
  }
  if (conditionType === 'ALL') {
    return condItemIds.every((id) => selectedItemIds.has(id));
  }
  return false;
}

function sortBranches(branches: SurveyQuestionBranch[]): SurveyQuestionBranch[] {
  return [...branches].sort((a, b) => {
    const pa = a.priority ?? Number.MAX_SAFE_INTEGER;
    const pb = b.priority ?? Number.MAX_SAFE_INTEGER;
    return pa - pb;
  });
}

export function findQuestionIdByCode(
  questionMap: Map<number, SurveyQuestion>,
  code: string,
): number | null {
  for (const question of questionMap.values()) {
    if (question.code === code) {
      return question.questionId;
    }
  }
  return null;
}

function skipExcludedNext(
  nextQuestionId: number | null,
  questionMap: Map<number, SurveyQuestion>,
): number | null {
  let current = nextQuestionId;
  while (current != null) {
    const next = questionMap.get(current);
    if (!next) {
      return null;
    }
    if (!EXCLUDED_SURVEY_QUESTION_CODES.has(next.code)) {
      return current;
    }
    const fallback = next.branches.find((branch) => branch.isDefault);
    current = fallback?.nextQuestionId ?? null;
  }
  return null;
}

/** 선택지 기준 다음 질문 — DB 분기 규칙만 따름 */
export function resolveNextQuestionIdWithHistory(
  question: SurveyQuestion,
  selectedItemIds: Set<number>,
  questionMap: Map<number, SurveyQuestion>,
): number | null {
  return skipExcludedNext(
    resolveNextQuestionId(question, selectedItemIds),
    questionMap,
  );
}

/** 선택지 기준 다음 질문 ID — 단일 문항 분기(DB 규칙) */
export function resolveNextQuestionId(
  question: SurveyQuestion,
  selectedItemIds: Set<number>,
): number | null {
  const branches = question.branches;
  if (!branches.length) {
    return null;
  }

  for (const branch of sortBranches(branches)) {
    if (branch.isDefault) continue;
    if (
      matchesCondition(selectedItemIds, branch.itemIds, branch.conditionType)
    ) {
      return branch.nextQuestionId;
    }
  }

  const defaultBranch = branches.find((b) => b.isDefault);
  return defaultBranch?.nextQuestionId ?? null;
}

/** 남은 문항 수 추정 — 실제 선택으로 현재 질문 분기 결정, 이후는 첫 항목으로 시뮬레이션 */
export function estimateRemainingSteps(
  startQuestionId: number | null,
  currentItemIds: number[],
  questionMap: Map<number, SurveyQuestion>,
  answeredIds: Set<number>,
): number {
  if (startQuestionId == null || answeredIds.has(startQuestionId)) {
    return 0;
  }

  const currentQuestion = questionMap.get(startQuestionId);
  if (!currentQuestion) return 1;

  // 현재 질문: 실제 선택지가 있으면 그것으로, 없으면 첫 항목으로 시뮬레이션
  let count = 1;
  const simItems =
    currentItemIds.length > 0
      ? currentItemIds
      : [currentQuestion.items[0]?.itemId].filter(
          (id): id is number => id != null,
        );
  if (simItems.length === 0) return count;

  let nextId = resolveNextQuestionIdWithHistory(
    currentQuestion,
    new Set(simItems),
    questionMap,
  );

  // 이후 질문: 각 질문의 첫 번째 항목으로 시뮬레이션
  while (nextId != null && !answeredIds.has(nextId)) {
    count += 1;
    const question = questionMap.get(nextId);
    if (!question) break;

    const firstItemId = question.items[0]?.itemId;
    if (firstItemId == null) break;

    nextId = resolveNextQuestionIdWithHistory(
      question,
      new Set([firstItemId]),
      questionMap,
    );
  }

  return count;
}

/** 응답 미리보기 — 질문·선택 항목 전문 */
export function buildAnswerPreviewRows(
  answers: SurveyAnswer[],
  questions: SurveyQuestion[] | undefined,
): { title: string; result: string }[] {
  if (!questions?.length) return [];

  const questionMap = buildQuestionMap(questions);

  return answers.flatMap((answer) => {
    const question = questionMap.get(answer.questionId);
    if (!question) return [];

    const result = answer.selectedItemIds
      .map((id) => question.items.find((item) => item.itemId === id)?.text)
      .filter((text): text is string => Boolean(text))
      .join(', ');

    return [{ title: question.text, result: result || '-' }];
  });
}

/** summary API 응답 → 모달·완료 화면용 행 (질문·답변 전문) */
export function buildSummaryPreviewRows(
  answers: {
    questionCode: string;
    questionText: string;
    selectedItems: { text: string }[];
  }[],
): { title: string; result: string }[] {
  return answers.map((answer) => ({
    title: answer.questionText,
    result:
      answer.selectedItems.map((item) => item.text).join(', ') || '-',
  }));
}
