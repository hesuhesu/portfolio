import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import {
  postExperienceDeliverApi,
  postExperienceDeliverCancelApi,
} from '../../../../../api/experience';
import { createTestQueryClient } from '../../../../../test/createTestQueryClient';
import usePostExperienceDeliver from './usePostExperienceDeliver';
import usePostExperienceDeliverCancel from './usePostExperienceDeliverCancel';

jest.mock('../../../../../common/hooks/useModal', () => ({
  useModal: () => ({
    handleModal: jest.fn(),
    resetModal: jest.fn(),
  }),
}));

jest.mock('../../../../../api/experience', () => ({
  postExperienceDeliverApi: jest.fn(),
  postExperienceDeliverCancelApi: jest.fn(),
}));

describe('experience deliver / serviceJourney 무효화', () => {
  const success = { data: { code: '0000' as const, message: 'ok' } };

  beforeEach(() => {
    jest.clearAllMocks();
    (postExperienceDeliverApi as jest.Mock).mockResolvedValue(success);
    (postExperienceDeliverCancelApi as jest.Mock).mockResolvedValue(success);
  });

  test('POST /api/experience/deliver 성공 직후(onSuccess) serviceJourney 프리픽스 무효화 — 모달 closeAction 전', async () => {
    const qc = createTestQueryClient();
    const spy = jest.spyOn(qc, 'invalidateQueries');

    const { result } = renderHook(() => usePostExperienceDeliver(), {
      wrapper: ({ children }) => (
        <QueryClientProvider client={qc}>{children}</QueryClientProvider>
      ),
    });

    const fd = new FormData();
    fd.append('experienceId', '1');
    await result.current.mutateAsync(fd);

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith(
        expect.objectContaining({ queryKey: ['serviceJourney'] }),
      );
    });
  });

  test('deliverCancel 성공 직후 serviceJourney 프리픽스 무효화', async () => {
    const qc = createTestQueryClient();
    const spy = jest.spyOn(qc, 'invalidateQueries');

    const { result } = renderHook(() => usePostExperienceDeliverCancel(), {
      wrapper: ({ children }) => (
        <QueryClientProvider client={qc}>{children}</QueryClientProvider>
      ),
    });

    await result.current.mutateAsync(99);

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith(
        expect.objectContaining({ queryKey: ['serviceJourney'] }),
      );
    });
  });
});
