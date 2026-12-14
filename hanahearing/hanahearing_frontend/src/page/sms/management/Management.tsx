import { useAtomValue } from 'jotai';
import { useEffect, useRef } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { franchiseIdAtom } from '../../../common/state';
import {
  defaultGetSmsScheduledApiForm,
  GetSmsScheduledApiForm,
} from '../interface/index';
import CountList from './features/CountList';
import Filter from './features/Filter';
import SmsList from './features/SmsList';
import TabContainer from './features/TabContainer';
import { useGetSmsScheduled } from './hooks/useGetSmsScheduled';
import { usePostSmsRemainCash } from './hooks/usePostSmsRemainCash';

const TAB_SEARCH_CACHE_KEY = 'smsManagementTabSearchCache';

const Management = () => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams({
      ...defaultGetSmsScheduledApiForm,
      franchiseId: franchiseId,
    });

  const { data: postSmsRemainCash } = usePostSmsRemainCash(franchiseId);
  const { data: getSmsDataList } = useGetSmsScheduled(searchParams);

  const form = useForm<GetSmsScheduledApiForm>({
    defaultValues: searchParams,
  });
  const tabSearchCacheRef = useRef<
    Partial<Record<string, GetSmsScheduledApiForm>>
  >({});

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(TAB_SEARCH_CACHE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<
        Record<string, GetSmsScheduledApiForm>
      >;
      tabSearchCacheRef.current = parsed || {};
    } catch {
      tabSearchCacheRef.current = {};
    }
  }, []);

  // URL 쿼리(searchParams)가 바뀌면 폼도 동기화하여 뒤로가기 시 검색 조건 복원
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  // 탭(type)별 마지막 검색 조건을 캐시한다.
  useEffect(() => {
    if (!searchParams?.type) return;
    tabSearchCacheRef.current[searchParams.type] = searchParams;
    try {
      sessionStorage.setItem(
        TAB_SEARCH_CACHE_KEY,
        JSON.stringify(tabSearchCacheRef.current),
      );
    } catch {
      // ignore storage write errors
    }
  }, [searchParams]);

  const onSubmit = (data: GetSmsScheduledApiForm) => {
    searchParamsNavigation('sms/management', { ...data, pageNo: 1 }, false);
  };

  const handleTypeChange = (type: string) => {
    const cached = tabSearchCacheRef.current[type];
    let persisted: GetSmsScheduledApiForm | undefined;
    if (!cached) {
      try {
        const raw = sessionStorage.getItem(TAB_SEARCH_CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<
            Record<string, GetSmsScheduledApiForm>
          >;
          persisted = parsed?.[type];
        }
      } catch {
        persisted = undefined;
      }
    }
    const resolved = cached ?? persisted;
    const nextParams: GetSmsScheduledApiForm = resolved
      ? { ...resolved, type, pageNo: 1 }
      : {
          ...searchParams,
          type,
          pageNo: 1,
          franchiseId: searchParams.franchiseId ?? franchiseId ?? null,
        };
    setSearchParams(nextParams);
  };

  // 헤더 센터 변경 시 SMS 관리 필터와 URL을 즉시 동기화해 자동 재조회한다.
  useEffect(() => {
    if (franchiseId == null) return;
    if (searchParams.franchiseId === franchiseId) return;

    setSearchParams((prev) => ({
      ...prev,
      franchiseId: franchiseId,
      pageNo: 1,
    }));
  }, [franchiseId, searchParams.franchiseId, setSearchParams]);

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">자동발송 관리</h3>
      <Filter onSubmit={onSubmit} />
      <CountList postSmsRemainCash={postSmsRemainCash} />
      <TabContainer
        searchParams={searchParams}
        onTypeChange={handleTypeChange}
      />
      <SmsList
        getSmsDataList={getSmsDataList}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
      />
    </FormProvider>
  );
};

export default Management;
