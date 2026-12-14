import type { ReactNode } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import {
  postCustomerMiddleConsultationApi,
  putCustomerMiddleConsultationApi,
} from '../../../../../api/customer/middleConsultation';
import { createTestQueryClient } from '../../../../../test/createTestQueryClient';
import { defaultCustomerMiddleConsultation } from '../interface';
import { startConsultationAiJourneyPoll } from '../utils/consultationAiJourneyPoll';
import usePostCustomerMiddleConsultation from './usePostCustomerMiddleConsultation';
import usePutCustomerMiddleConsultation from './usePutCustomerMiddleConsultation';

jest.mock('../../../../../common/hooks/useModal', () => ({
  useModal: () => ({
    handleModal: jest.fn(),
    resetModal: jest.fn(),
  }),
}));

jest.mock('../../features/CustomerDetailCommonDataProvider', () => ({
  useCustomerDetailCommonData: () => ({
    commonData: {},
    setCommonData: jest.fn(),
    commonDataNavigation: jest.fn(),
    defaultNavigateUrl: 'customer/detail',
  }),
}));

jest.mock('../../../../../api/customer/middleConsultation', () => ({
  postCustomerMiddleConsultationApi: jest.fn(),
  putCustomerMiddleConsultationApi: jest.fn(),
}));

jest.mock('../utils/consultationRecordingDraft', () => ({
  clearConsultationRecordingDraft: jest.fn(),
}));

jest.mock('../utils/consultationStreamingRecordingEngine', () => ({
  consultationStreamingRecordingEngine: {
    isRunning: () => false,
    resetTranscriptState: jest.fn(),
  },
}));

jest.mock('../utils/consultationAiJourneyPoll', () => {
  const actual = jest.requireActual('../utils/consultationAiJourneyPoll');
  return {
    ...actual,
    startConsultationAiJourneyPoll: jest.fn(),
  };
});

jest.mock('react-router-dom', () => ({
  useParams: () => ({ id: '42' }),
}));

const postApi = postCustomerMiddleConsultationApi as jest.Mock;
const putApi = putCustomerMiddleConsultationApi as jest.Mock;
const startPoll = startConsultationAiJourneyPoll as jest.Mock;

function wrapper(qc: ReturnType<typeof createTestQueryClient>) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
  };
}

describe('상담 저장 후 여정 AI 폴링 시작', () => {
  beforeEach(() => {
    startPoll.mockReset();
    postApi.mockReset();
    putApi.mockReset();
  });

  test('POST 성공(code 0000)이고 원문이 있으면 폴링을 시작한다', async () => {
    postApi.mockResolvedValue({ data: { code: '0000', message: 'ok' } });
    const qc = createTestQueryClient();
    const { result } = renderHook(() => usePostCustomerMiddleConsultation(), {
      wrapper: wrapper(qc),
    });

    await result.current.mutateAsync({
      ...defaultCustomerMiddleConsultation,
      transcript: '상담 원문입니다.',
    });

    await waitFor(() => {
      expect(startPoll).toHaveBeenCalledWith(
        expect.objectContaining({ customerId: 42, queryClient: qc }),
      );
    });
  });

  test('PUT 성공(code 0000)이고 원문이 있으면 폴링을 시작한다', async () => {
    putApi.mockResolvedValue({ data: { code: '0000', message: 'ok' } });
    const qc = createTestQueryClient();
    const { result } = renderHook(() => usePutCustomerMiddleConsultation(), {
      wrapper: wrapper(qc),
    });

    await result.current.mutateAsync({
      ...defaultCustomerMiddleConsultation,
      consultationId: 9,
      transcript: '수정된 상담 원문',
    });

    await waitFor(() => {
      expect(startPoll).toHaveBeenCalledWith(
        expect.objectContaining({ customerId: 42, queryClient: qc }),
      );
    });
  });

  test('저장이 실패하면 폴링을 시작하지 않는다', async () => {
    postApi.mockResolvedValue({
      data: { code: 'E000001', message: '저장에 실패했습니다.' },
    });
    const qc = createTestQueryClient();
    const { result } = renderHook(() => usePostCustomerMiddleConsultation(), {
      wrapper: wrapper(qc),
    });

    await result.current.mutateAsync({
      ...defaultCustomerMiddleConsultation,
      transcript: '상담 원문입니다.',
    });

    await waitFor(() => {
      expect(postApi).toHaveBeenCalled();
    });
    expect(startPoll).not.toHaveBeenCalled();
  });

  test('원문이 없으면 폴링을 시작하지 않는다', async () => {
    postApi.mockResolvedValue({ data: { code: '0000', message: 'ok' } });
    putApi.mockResolvedValue({ data: { code: '0000', message: 'ok' } });
    const qc = createTestQueryClient();

    const { result: postResult } = renderHook(
      () => usePostCustomerMiddleConsultation(),
      { wrapper: wrapper(qc) },
    );
    await postResult.current.mutateAsync({
      ...defaultCustomerMiddleConsultation,
      transcript: '   ',
    });

    const { result: putResult } = renderHook(
      () => usePutCustomerMiddleConsultation(),
      { wrapper: wrapper(qc) },
    );
    await putResult.current.mutateAsync({
      ...defaultCustomerMiddleConsultation,
      consultationId: 9,
      transcript: '',
    });

    await waitFor(() => {
      expect(postApi).toHaveBeenCalled();
      expect(putApi).toHaveBeenCalled();
    });
    expect(startPoll).not.toHaveBeenCalled();
  });
});
