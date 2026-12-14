import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { postCustomerSignCustomerIdApi } from '../../../../../../api/customer';
import { createTestQueryClient } from '../../../../../../test/createTestQueryClient';
import { usePostCustomerSignCustomerId } from './usePostCustomerSignCustomerId';

jest.mock('../../../../../../common/hooks/useModal', () => ({
  useModal: () => ({
    handleModal: jest.fn(),
    resetModal: jest.fn(),
  }),
}));

jest.mock('../../../../../../common/hooks/useGoNavigation', () => ({
  __esModule: true,
  default: () => ({
    goToNavigation: jest.fn(),
  }),
}));

jest.mock('../../../../../../api/customer', () => ({
  postCustomerSignCustomerIdApi: jest.fn(),
}));

describe('usePostCustomerSignCustomerId', () => {
  beforeEach(() => {
    (postCustomerSignCustomerIdApi as jest.Mock).mockResolvedValue({
      data: { code: '0000', message: 'ok' },
    });
  });

  test('code 0000일 때 serviceJourney 쿼리를 무효화한다', async () => {
    const qc = createTestQueryClient();
    const spy = jest.spyOn(qc, 'invalidateQueries');

    const { result } = renderHook(() => usePostCustomerSignCustomerId(), {
      wrapper: ({ children }) => (
        <QueryClientProvider client={qc}>{children}</QueryClientProvider>
      ),
    });

    await result.current.mutateAsync({
      customerId: 55,
      file: new File(['x'], 'sign.png', { type: 'image/png' }),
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
