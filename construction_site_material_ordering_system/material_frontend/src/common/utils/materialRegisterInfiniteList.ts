import type {
  InfiniteData,
  InfiniteQueryObserverResult,
  QueryClient,
  QueryKey,
} from '@tanstack/react-query';

type MaterialListPage = {
  data?: {
    result?: Array<{ totalCount?: number }>;
  };
};

type MaterialInfiniteData = InfiniteData<MaterialListPage>;

/** 자재등록 목록 API totalCount (첫 페이지 기준) */
export const resolveMaterialRegisterTotalCount = (
  data?: MaterialInfiniteData,
): number => data?.pages?.[0]?.data?.result?.[0]?.totalCount ?? 0;

/** 무한 스크롤 — 다음 페이지가 없거나 0건 응답 시까지 연속 조회 */
export const loadAllMaterialRegisterPages = async (
  fetchNextPage: () => Promise<
    InfiniteQueryObserverResult<MaterialInfiniteData, Error>
  >,
  hasNextPage: boolean,
): Promise<void> => {
  if (!hasNextPage) return;

  let result = await fetchNextPage();

  while (result.hasNextPage) {
    const pages = result.data?.pages ?? [];
    const lastItems = pages[pages.length - 1]?.data?.result ?? [];
    if (lastItems.length === 0) break;
    result = await fetchNextPage();
  }
};

type FetchNextMaterialPage = () => Promise<
  InfiniteQueryObserverResult<MaterialInfiniteData, Error>
>;

export type MaterialRegisterFetchPage = (
  pageNo: number,
) => Promise<MaterialListPage>;

/** pageNo 기준 전 페이지 조회 (캐시 비우지 않음) */
export const fetchAllMaterialRegisterPages = async (
  fetchPage: MaterialRegisterFetchPage,
): Promise<MaterialInfiniteData> => {
  const pages: MaterialListPage[] = [];
  const pageParams: number[] = [];
  let pageNo = 1;

  while (true) {
    const page = await fetchPage(pageNo);
    pages.push(page);
    pageParams.push(pageNo);

    const result = page?.data?.result ?? [];
    if (result.length === 0) break;

    const totalCount = result[0]?.totalCount ?? 0;
    const loadedCount = pages.reduce(
      (acc, p) => acc + (p?.data?.result?.length ?? 0),
      0,
    );
    if (loadedCount >= totalCount) break;

    pageNo++;
  }

  return { pages, pageParams };
};

/** 전체 목록 새로고침 — 기존 목록 유지 후 조회 완료 시 일괄 교체 */
export const refreshMaterialRegisterInfiniteList = async (
  queryClient: QueryClient,
  queryKey: QueryKey,
  fetchPage: MaterialRegisterFetchPage,
): Promise<void> => {
  const freshData = await fetchAllMaterialRegisterPages(fetchPage);
  queryClient.setQueryData(queryKey, freshData);
};
