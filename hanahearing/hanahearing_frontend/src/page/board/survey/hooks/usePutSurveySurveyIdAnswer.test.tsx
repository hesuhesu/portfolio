import React from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { putSurveySurveyIdAnswerApi } from '../../../../api/board/survey';
import { createTestQueryClient } from '../../../../test/createTestQueryClient';
import {
  surveyAnswerPathWithPrompt,
  surveyManagementOpenPickPath,
} from '../../../../common/component/survey/surveyPromptQuery';
import { fetchSurveyPendingPromptList } from '../../../../common/hooks/survey/useGetSurveyPendingPrompt';
import { usePutSurveySurveyIdAnswer } from './usePutSurveySurveyIdAnswer';

const mockGoToNavigation = jest.fn();
const mockHandleModal = jest.fn();

jest.mock('jotai', () => {
  const actual = jest.requireActual<typeof import('jotai')>('jotai');
  return {
    ...actual,
    useAtomValue: () => ({ userId: '99', role: '2' }),
  };
});

jest.mock('../../../../common/hooks/useGoNavigation', () => ({
  __esModule: true,
  default: () => ({ goToNavigation: mockGoToNavigation }),
}));

jest.mock('../../../../common/hooks/useModal', () => ({
  useModal: () => ({
    handleModal: mockHandleModal,
    resetModal: jest.fn(),
  }),
}));

jest.mock('../../../../api/board/survey', () => ({
  putSurveySurveyIdAnswerApi: jest.fn(),
}));

jest.mock('../../../../common/hooks/survey/useGetSurveyPendingPrompt', () => ({
  fetchSurveyPendingPromptList: jest.fn(),
}));

describe('usePutSurveySurveyIdAnswer', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (putSurveySurveyIdAnswerApi as jest.Mock).mockResolvedValue({
      data: { code: '0000' },
    });
  });

  test('연쇄 없으면 답변 경로만 replace (쿼리 없음)', async () => {
    const qc = createTestQueryClient();
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={qc}>{children}</QueryClientProvider>
    );
    const { result } = renderHook(() => usePutSurveySurveyIdAnswer(), {
      wrapper,
    });

    result.current.mutate({
      surveyId: 5,
      data: [],
      chainNextPendingAfterSubmit: false,
    });

    await waitFor(() => {
      expect(mockGoToNavigation).toHaveBeenCalledWith(
        'board/survey/answer/5',
        {},
        true,
      );
    });
    expect(fetchSurveyPendingPromptList).not.toHaveBeenCalled();
  });

  test('연쇄 true·남은 미참여 있으면 management openPick 경로로 replace', async () => {
    (fetchSurveyPendingPromptList as jest.Mock).mockResolvedValue([
      { surveyId: 6, title: 'B', status: 1, answeredYn: '미참여' },
    ]);

    const qc = createTestQueryClient();
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={qc}>{children}</QueryClientProvider>
    );
    const { result } = renderHook(() => usePutSurveySurveyIdAnswer(), {
      wrapper,
    });

    result.current.mutate({
      surveyId: 5,
      data: [],
      chainNextPendingAfterSubmit: true,
    });

    await waitFor(() => {
      expect(mockGoToNavigation).toHaveBeenCalledWith(
        surveyManagementOpenPickPath(),
        {},
        true,
      );
    });
    expect(fetchSurveyPendingPromptList).toHaveBeenCalledWith(99);
  });

  test('연쇄 true·미참여 없으면 answer?fromSurveyPrompt=1 replace', async () => {
    (fetchSurveyPendingPromptList as jest.Mock).mockResolvedValue([]);

    const qc = createTestQueryClient();
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={qc}>{children}</QueryClientProvider>
    );
    const { result } = renderHook(() => usePutSurveySurveyIdAnswer(), {
      wrapper,
    });

    result.current.mutate({
      surveyId: 8,
      data: [],
      chainNextPendingAfterSubmit: true,
    });

    await waitFor(() => {
      expect(mockGoToNavigation).toHaveBeenCalledWith(
        surveyAnswerPathWithPrompt(8),
        {},
        true,
      );
    });
  });

  test('연쇄 true·재조회 실패 시 쿼리 없는 답변으로 폴백', async () => {
    (fetchSurveyPendingPromptList as jest.Mock).mockRejectedValue(
      new Error('network'),
    );

    const qc = createTestQueryClient();
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={qc}>{children}</QueryClientProvider>
    );
    const { result } = renderHook(() => usePutSurveySurveyIdAnswer(), {
      wrapper,
    });

    result.current.mutate({
      surveyId: 3,
      data: [],
      chainNextPendingAfterSubmit: true,
    });

    await waitFor(() => {
      expect(mockGoToNavigation).toHaveBeenCalledWith(
        'board/survey/answer/3',
        {},
        true,
      );
    });
  });

  test('code !== 0000 이면 handleModal', async () => {
    (putSurveySurveyIdAnswerApi as jest.Mock).mockResolvedValue({
      data: { code: 'E001', message: '실패' },
    });

    const qc = createTestQueryClient();
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={qc}>{children}</QueryClientProvider>
    );
    const { result } = renderHook(() => usePutSurveySurveyIdAnswer(), {
      wrapper,
    });

    result.current.mutate({
      surveyId: 1,
      data: [],
      chainNextPendingAfterSubmit: true,
    });

    await waitFor(() => {
      expect(mockHandleModal).toHaveBeenCalledWith(
        expect.objectContaining({
          isOpen: true,
          title: '설문 제출',
          type: 'error',
        }),
      );
    });
    expect(mockGoToNavigation).not.toHaveBeenCalled();
  });
});
