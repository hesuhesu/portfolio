import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import {
  deleteCustomerAudiogramApi,
  putCustomerAudiogramApi,
} from '../../../../../../api/customer/rightAudiogram';
import { createTestQueryClient } from '../../../../../../test/createTestQueryClient';
import useDeleteAudiogram from './useDeleteAudiogram';
import usePutAudiogram from './usePutAudiogram';

jest.mock('../../../../../../common/hooks/useModal', () => ({
  useModal: () => ({
    handleModal: jest.fn(),
    resetModal: jest.fn(),
  }),
}));

jest.mock('../../../../../../api/customer/rightAudiogram', () => ({
  putCustomerAudiogramApi: jest.fn(),
  deleteCustomerAudiogramApi: jest.fn(),
}));

describe('audiogram put/delete / serviceJourney 무효화', () => {
  beforeEach(() => {
    (putCustomerAudiogramApi as jest.Mock).mockResolvedValue({ data: {} });
    (deleteCustomerAudiogramApi as jest.Mock).mockResolvedValue({ data: {} });
  });

  test('usePutAudiogram 성공 시 serviceJourney(88) 무효화', async () => {
    const qc = createTestQueryClient();
    const spy = jest.spyOn(qc, 'invalidateQueries');

    const { result } = renderHook(() => usePutAudiogram(), {
      wrapper: ({ children }) => (
        <QueryClientProvider client={qc}>{children}</QueryClientProvider>
      ),
    });

    await result.current.mutateAsync({
      customerId: '88',
      audiogramId: 1,
      data: {} as any,
    });

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith(
        expect.objectContaining({ queryKey: ['serviceJourney'] }),
      );
    });
  });

  test('useDeleteAudiogram 성공 시 serviceJourney(88) 무효화', async () => {
    const qc = createTestQueryClient();
    const spy = jest.spyOn(qc, 'invalidateQueries');

    const { result } = renderHook(() => useDeleteAudiogram(), {
      wrapper: ({ children }) => (
        <QueryClientProvider client={qc}>{children}</QueryClientProvider>
      ),
    });

    await result.current.mutateAsync({
      customerId: '88',
      audiogramId: 1,
    });

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith(
        expect.objectContaining({ queryKey: ['serviceJourney'] }),
      );
    });
  });
});
