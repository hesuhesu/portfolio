import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { postSmsSendApi } from '../../../../../api/sms/sms';
import { createTestQueryClient } from '../../../../../test/createTestQueryClient';
import { usePostSmsSend } from '../../../management/hooks/usePostSmsSend';

jest.mock('../../../../../common/hooks/useModal', () => ({
  useModal: () => ({
    handleModal: jest.fn(),
    resetModal: jest.fn(),
  }),
}));

jest.mock('../../../../../api/sms/sms', () => ({
  postSmsSendApi: jest.fn(),
}));

/**
 * SmsSend.tsx와 동일: 성공 콜백에서 serviceJourney 무효화
 */
describe('SmsSend / usePostSmsSend serviceJourney 연동', () => {
  beforeEach(() => {
    (postSmsSendApi as jest.Mock).mockResolvedValue({
      data: {
        result_code: '1',
        success_cnt: 1,
        error_cnt: 0,
      },
    });
  });

  test('문자 발송 성공 시 serviceJourney 쿼리를 무효화한다', async () => {
    const qc = createTestQueryClient();
    const spy = jest.spyOn(qc, 'invalidateQueries');
    const journeyCustomerId = 88;

    const { result } = renderHook(
      () =>
        usePostSmsSend(
          journeyCustomerId > 0
            ? () => {
                qc.invalidateQueries({
                  queryKey: ['serviceJourney'],
                });
              }
            : undefined,
        ),
      {
        wrapper: ({ children }) => (
          <QueryClientProvider client={qc}>{children}</QueryClientProvider>
        ),
      },
    );

    await result.current.mutateAsync({
      data: {} as any,
      image1: null,
      image2: null,
      image3: null,
    });

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith(
        expect.objectContaining({
          queryKey: ['serviceJourney'],
        }),
      );
    });
  });
});
