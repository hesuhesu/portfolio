import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { SurveyQuestion } from '@/api/ema';
import { toAppPath } from '@/common/utils/routePath';
import {
  buildQuestionMap,
  estimateRemainingSteps,
  findStartQuestion,
  isMultiSelectQuestion,
  resolveNextQuestionIdWithHistory,
  type SurveyAnswer,
} from '../utils/surveyBranch';

const SINGLE_SELECT_ADVANCE_DELAY_MS = 500;

type UseSurveyPracticeFlowOptions = {
  /** 첫 문항에서 이전 시 이동 경로 (기본: login) */
  firstBackPath?: string;
  /** 자유기술에서 돌아올 때 마지막 문항 복원 */
  resumeAnswers?: SurveyAnswer[];
};

/** 연습 설문 — 분기·이전/다음 네비게이션 상태 */
export function useSurveyPracticeFlow(
  questions: SurveyQuestion[] | undefined,
  options?: UseSurveyPracticeFlowOptions,
) {
  const navigate = useNavigate();
  const firstBackPath = options?.firstBackPath ?? toAppPath('login');
  const resumeAnswers = options?.resumeAnswers;
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const questionMap = useMemo(
    () => (questions ? buildQuestionMap(questions) : new Map()),
    [questions],
  );

  const startQuestion = useMemo(
    () => (questions ? findStartQuestion(questions) : undefined),
    [questions],
  );

  const [answers, setAnswers] = useState<SurveyAnswer[]>([]);
  const [currentQuestionId, setCurrentQuestionId] = useState<number | null>(
    null,
  );
  const [selectedItemIds, setSelectedItemIds] = useState<number[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [isAdvancing, setIsAdvancing] = useState(false);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) {
        clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!startQuestion) return;

    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    setIsAdvancing(false);

    if (resumeAnswers?.length) {
      const last = resumeAnswers[resumeAnswers.length - 1];
      setAnswers(resumeAnswers.slice(0, -1));
      setCurrentQuestionId(last.questionId);
      setSelectedItemIds([...last.selectedItemIds]);
      setIsComplete(false);
      setValidationError('');
      return;
    }

    setAnswers([]);
    setCurrentQuestionId(startQuestion.questionId);
    setSelectedItemIds([]);
    setIsComplete(false);
    setValidationError('');
  }, [resumeAnswers, startQuestion?.questionId]);

  const currentQuestion = currentQuestionId
    ? questionMap.get(currentQuestionId)
    : undefined;

  const stepNumber = answers.length + 1;
  const answeredIdSet = useMemo(
    () => new Set(answers.map((a) => a.questionId)),
    [answers],
  );

  const remainingEstimate = useMemo(() => {
    if (!currentQuestionId || isComplete) return 0;
    return estimateRemainingSteps(
      currentQuestionId,
      selectedItemIds,
      questionMap,
      answeredIdSet,
    );
  }, [answeredIdSet, currentQuestionId, isComplete, questionMap, selectedItemIds]);

  const totalSteps = isComplete
    ? answers.length
    : answers.length + Math.max(remainingEstimate, 1);

  const progressPercent =
    totalSteps > 0 ? Math.round((stepNumber / totalSteps) * 100) : 0;

  const toggleItem = useCallback(
    (itemId: number) => {
      setValidationError('');
      const isMulti = currentQuestion
        ? isMultiSelectQuestion(currentQuestion)
        : false;
      setSelectedItemIds((prev) => {
        if (isMulti) {
          return prev.includes(itemId)
            ? prev.filter((id) => id !== itemId)
            : [...prev, itemId];
        }
        return [itemId];
      });
    },
    [currentQuestion],
  );

  // 선택값을 명시적으로 받아 응답 확정 + 다음 문항으로 이동 (단일 선택 자동 진행에 재사용)
  const commitAndAdvance = useCallback(
    (selection: number[]) => {
      if (!currentQuestion) return;

      if (selection.length === 0) {
        setValidationError('항목을 하나 이상 선택해주세요.');
        return;
      }

      const selectionSet = new Set(selection);
      const nextQuestionId = resolveNextQuestionIdWithHistory(
        currentQuestion,
        selectionSet,
        questionMap,
      );

      const nextAnswer: SurveyAnswer = {
        questionId: currentQuestion.questionId,
        selectedItemIds: [...selection],
      };

      setAnswers((prev) => [...prev, nextAnswer]);
      setValidationError('');

      if (nextQuestionId == null || !questionMap.has(nextQuestionId)) {
        setIsComplete(true);
        setCurrentQuestionId(null);
        setSelectedItemIds([]);
        return;
      }

      setCurrentQuestionId(nextQuestionId);
      setSelectedItemIds([]);
    },
    [answers, currentQuestion, questionMap],
  );

  const goNext = useCallback(() => {
    if (isAdvancing) return;
    commitAndAdvance(selectedItemIds);
  }, [commitAndAdvance, isAdvancing, selectedItemIds]);

  // 단일 선택 — 선택 표시 0.5초 유지 후 다음 문항으로 자동 진행
  const selectItem = useCallback(
    (itemId: number) => {
      if (!currentQuestion || isAdvancing) return;
      if (isMultiSelectQuestion(currentQuestion)) {
        toggleItem(itemId);
        return;
      }

      setValidationError('');
      setSelectedItemIds([itemId]);
      setIsAdvancing(true);

      if (advanceTimerRef.current) {
        clearTimeout(advanceTimerRef.current);
      }

      advanceTimerRef.current = setTimeout(() => {
        advanceTimerRef.current = null;
        commitAndAdvance([itemId]);
        setIsAdvancing(false);
      }, SINGLE_SELECT_ADVANCE_DELAY_MS);
    },
    [commitAndAdvance, currentQuestion, isAdvancing, toggleItem],
  );

  const goPrev = useCallback(() => {
    if (isAdvancing) return;

    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
      setIsAdvancing(false);
    }

    if (answers.length === 0) {
      navigate(firstBackPath);
      return;
    }

    const prevAnswers = answers.slice(0, -1);
    const last = answers[answers.length - 1];

    setIsComplete(false);
    setAnswers(prevAnswers);
    setCurrentQuestionId(last.questionId);
    setSelectedItemIds(last.selectedItemIds);
    setValidationError('');
  }, [answers, firstBackPath, isAdvancing, navigate]);

  return {
    currentQuestion,
    selectedItemIds,
    stepNumber,
    totalSteps,
    progressPercent,
    isComplete,
    isAdvancing,
    validationError,
    toggleItem,
    selectItem,
    goNext,
    goPrev,
    answers,
  };
}
