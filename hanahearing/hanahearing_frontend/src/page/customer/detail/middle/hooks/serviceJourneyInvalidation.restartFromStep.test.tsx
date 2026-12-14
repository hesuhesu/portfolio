import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { postCustomerServiceJourneyRestartFromStepApi } from '../../../../../api/customer/serviceJourney';
import { createTestQueryClient } from '../../../../../test/createTestQueryClient';
import usePostServiceJourneyRestartFromStep from './serviceJourney/usePostServiceJourneyRestartFromStep';

jest.mock('../../../../../common/hooks/useModal', () => ({
  useModal: () => ({
    handleModal: jest.fn(),
    resetModal: jest.fn(),
  }),
}));

jest.mock('../../../../../api/customer/serviceJourney', () => ({
  postCustomerServiceJourneyRestartFromStepApi: jest.fn(),
}));

jest.mock('react-router-dom', () => ({
  useParams: () => ({ id: '42' }),
}));

describe('restart-from-step / serviceJourney 무효화', () => {
  beforeEach(() => {
    (postCustomerServiceJourneyRestartFromStepApi as jest.Mock).mockResolvedValue({
      data: {
        code: '0000',
        message: 'ok',
        // 재시작 API는 wipe만 반환한다. AUTO 체크는 GET 훅의 reconcile이 담당한다.
        result: { focus: null, journey: { currentStepNo: 8, steps: [] } },
      },
    });
  });

  test('성공 시 serviceJourney(42)를 active refetch로 무효화한다', async () => {
    const qc = createTestQueryClient();
    const spy = jest.spyOn(qc, 'invalidateQueries');

    const { result } = renderHook(() => usePostServiceJourneyRestartFromStep(), {
      wrapper: ({ children }) => (
        <QueryClientProvider client={qc}>{children}</QueryClientProvider>
      ),
    });

    await result.current.mutateAsync({ fromStepNo: 8 });

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith(
        expect.objectContaining({
          queryKey: ['serviceJourney', 42],
          refetchType: 'active',
        }),
      );
    });
    // 초기화 버튼에서 reconcile을 직접 부르지 않고 GET 훅 refetch에 맡긴다
    expect(postCustomerServiceJourneyRestartFromStepApi).toHaveBeenCalledTimes(1);
  });
});
