import React from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { render, waitFor } from '@testing-library/react';
import { createTestQueryClient } from '../../../test/createTestQueryClient';
import { SurveyPromptChecker } from './SurveyPromptChecker';

const mockHandleModal = jest.fn();
const mockGoToNavigation = jest.fn();
const mockUseGetSurveyPendingPrompt = jest.fn();

jest.mock('../../hooks/survey/useGetSurveyPendingPrompt', () => ({
  useGetSurveyPendingPrompt: (...args: unknown[]) =>
    mockUseGetSurveyPendingPrompt(...args),
}));

jest.mock('../../hooks/useModal', () => ({
  useModal: () => ({
    handleModal: mockHandleModal,
    resetModal: jest.fn(),
  }),
}));

jest.mock('../../hooks/useGoNavigation', () => ({
  __esModule: true,
  default: () => ({ goToNavigation: mockGoToNavigation }),
}));

jest.mock('../../utils/cookieUtils', () => ({
  getCookie: jest.fn(() => ''),
  setCookie: jest.fn(),
  getNext5AM: jest.fn(() => new Date()),
}));

jest.mock('jotai', () => {
  const actual = jest.requireActual<typeof import('jotai')>('jotai');
  return {
    ...actual,
    useAtomValue: () => ({ userId: '1', role: '2' }),
  };
});

jest.mock('react-router-dom', () => ({
  useSearchParams: () => {
    const sp = new URLSearchParams();
    sp.set('fromSurveyPrompt', '1');
    sp.set('openPendingPick', '1');
    return [sp, jest.fn()];
  },
}));

describe('SurveyPromptChecker', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useRealTimers();
    mockUseGetSurveyPendingPrompt.mockReturnValue({
      data: [
        {
          surveyId: 10,
          title: '테스트 설문',
          surveyPeriod: '2024-01-01 ~ 2024-12-31',
          answeredYn: '미참여',
          status: 1,
        },
      ],
      isFetched: true,
      isSuccess: true,
      isError: false,
    });
  });

  test('openPendingPick 쿼리면 커스텀 선택 모달 후 management로 strip', async () => {
    jest.useFakeTimers();
    const qc = createTestQueryClient();

    render(
      <QueryClientProvider client={qc}>
        <SurveyPromptChecker />
      </QueryClientProvider>,
    );

    await waitFor(() => {
      expect(mockHandleModal).toHaveBeenCalled();
    });

    const customModalCall = mockHandleModal.mock.calls.find(
      (call) => call[0]?.type === '',
    );
    expect(customModalCall).toBeDefined();

    jest.runAllTimers();

    await waitFor(() => {
      expect(mockGoToNavigation).toHaveBeenCalledWith(
        'board/survey/management',
        {},
        true,
      );
    });
  });
});
