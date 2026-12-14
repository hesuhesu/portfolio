import type { InfiniteData } from '@tanstack/react-query';

type RequestListPage = {
  data?: {
    result?: { totalCount?: number };
  };
};

/** 지급·구매요청 목록 API totalCount (첫 페이지 기준) */
export const resolveRequestListTotalCount = (
  data?: InfiniteData<RequestListPage>,
): number => data?.pages?.[0]?.data?.result?.totalCount ?? 0;
