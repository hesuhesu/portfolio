import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import usePostAudiogram from './usePostAudiogram';
import { createTestQueryClient } from '../../../../../../test/createTestQueryClient';

jest.mock('../../../../../../common/hooks/useModal', () => ({
  useModal: () => ({
    handleModal: jest.fn(),
    resetModal: jest.fn(),
  }),
}));

jest.mock('../../../../../../api/customer/rightAudiogram', () => ({
  postCustomerAudiogramApi: jest.fn(() => Promise.resolve({ data: {} })),
}));

describe('usePostAudiogram', () => {
  test('저장 성공 시 serviceJourney 쿼리를 무효화한다', async () => {
    const qc = createTestQueryClient();
    const spy = jest.spyOn(qc, 'invalidateQueries');

    const { result } = renderHook(() => usePostAudiogram(), {
      wrapper: ({ children }) => (
        <QueryClientProvider client={qc}>{children}</QueryClientProvider>
      ),
    });

    result.current.mutate({
      customerId: '77',
      data: {} as any,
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
