import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import {
  postCustomerMiddleReserveApi,
  putCustomerMiddleReserveApi,
  putCustomerMiddleReserveStatusApi,
} from '../../../../../api/customer/middleReserve';
import { createTestQueryClient } from '../../../../../test/createTestQueryClient';
import { defaultCustomerMiddleReserve } from '../interface';
import usePostCustomerMiddleReserve from './usePostCustomerMiddleReserve';
import usePutCustomerMiddleReserve from './usePutCustomerMiddleReserve';
import usePutCustomerMiddleReserveStatus from './usePutCustomerMiddleReserveStatus';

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

jest.mock('../../../../../api/customer/middleReserve', () => ({
  postCustomerMiddleReserveApi: jest.fn(),
  putCustomerMiddleReserveApi: jest.fn(),
  putCustomerMiddleReserveStatusApi: jest.fn(),
}));

jest.mock('react-router-dom', () => ({
  useParams: () => ({ id: '42' }),
}));

describe('middle reserve / serviceJourney 무효화', () => {
  const success = { data: { code: '0000' as const, message: 'ok' } };

  beforeEach(() => {
    (postCustomerMiddleReserveApi as jest.Mock).mockResolvedValue(success);
    (putCustomerMiddleReserveApi as jest.Mock).mockResolvedValue(success);
    (putCustomerMiddleReserveStatusApi as jest.Mock).mockResolvedValue(success);
  });

  test('usePostCustomerMiddleReserve 성공 시 serviceJourney 프리픽스 무효화', async () => {
    const qc = createTestQueryClient();
    const spy = jest.spyOn(qc, 'invalidateQueries');

    const { result } = renderHook(() => usePostCustomerMiddleReserve(), {
      wrapper: ({ children }) => (
        <QueryClientProvider client={qc}>{children}</QueryClientProvider>
      ),
    });

    await result.current.mutateAsync({
      ...defaultCustomerMiddleReserve,
      customerId: 1,
    });

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith(
        expect.objectContaining({ queryKey: ['serviceJourney'] }),
      );
    });
  });

  test('usePutCustomerMiddleReserve 성공 시 serviceJourney 프리픽스 무효화', async () => {
    const qc = createTestQueryClient();
    const spy = jest.spyOn(qc, 'invalidateQueries');

    const { result } = renderHook(() => usePutCustomerMiddleReserve(), {
      wrapper: ({ children }) => (
        <QueryClientProvider client={qc}>{children}</QueryClientProvider>
      ),
    });

    await result.current.mutateAsync({
      ...defaultCustomerMiddleReserve,
      customerId: 1,
    });

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith(
        expect.objectContaining({ queryKey: ['serviceJourney'] }),
      );
    });
  });

  test('usePutCustomerMiddleReserveStatus 성공 시 serviceJourney 프리픽스 무효화', async () => {
    const qc = createTestQueryClient();
    const spy = jest.spyOn(qc, 'invalidateQueries');

    const { result } = renderHook(() => usePutCustomerMiddleReserveStatus(), {
      wrapper: ({ children }) => (
        <QueryClientProvider client={qc}>{children}</QueryClientProvider>
      ),
    });

    await result.current.mutateAsync({
      reserveId: 9,
      newStatus: 2,
      franchiseId: 1,
    });

    await waitFor(() => {
      expect(spy).toHaveBeenCalledWith(
        expect.objectContaining({ queryKey: ['serviceJourney'] }),
      );
    });
  });
});
