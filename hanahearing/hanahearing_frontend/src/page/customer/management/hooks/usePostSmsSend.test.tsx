import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { postSmsSendApi } from '../../../../api/sms/sms';
import { createTestQueryClient } from '../../../../test/createTestQueryClient';
import { usePostSmsSend } from './usePostSmsSend';

jest.mock('../../../../common/hooks/useModal', () => ({
  useModal: () => ({
    handleModal: jest.fn(),
    resetModal: jest.fn(),
  }),
}));

jest.mock('../../../../api/sms/sms', () => ({
  postSmsSendApi: jest.fn(),
}));

describe('usePostSmsSend', () => {
  beforeEach(() => {
    (postSmsSendApi as jest.Mock).mockResolvedValue({
      data: {
        result_code: '1',
        success_cnt: 1,
        error_cnt: 0,
      },
    });
  });

  test('성공 시 successCallback을 호출한다', async () => {
    const qc = createTestQueryClient();
    const onSuccess = jest.fn();

    const { result } = renderHook(() => usePostSmsSend(onSuccess), {
      wrapper: ({ children }) => (
        <QueryClientProvider client={qc}>{children}</QueryClientProvider>
      ),
    });

    await result.current.mutateAsync({
      data: {} as any,
      image1: null,
      image2: null,
      image3: null,
    });

    await waitFor(() => {
      expect(onSuccess).toHaveBeenCalledTimes(1);
    });
  });
});
