import { QueryClient } from '@tanstack/react-query';

/** 단위 테스트용: 재시도 없이 QueryClient 생성 */
export function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
}
