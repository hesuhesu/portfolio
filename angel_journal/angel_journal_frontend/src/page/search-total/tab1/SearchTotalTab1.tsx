import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import {
  defaultGetStatisticsAllSearchApiForm,
  GetStatisticsAllSearchApiForm,
} from '../../../interface/statistics';
import Filter from './features/Filter';
import List from './features/List';
import { schoolInfo } from '../../../common/state';
import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
import { useGetStatisticsAllSearch } from '../../../hooks/statistics/useGetStatisticsAllSearch';

const SearchTotalTab1 = () => {
  const school = useAtomValue(schoolInfo);
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    ...defaultGetStatisticsAllSearchApiForm,
    schoolOid: school?.oid ?? null,
    schoolSub: String(school?.mySchoolSubList[0]),
  });
  const form = useForm<GetStatisticsAllSearchApiForm>({
    defaultValues: searchParams,
  });
  const { data: getStatisticsAllSearch, refetch } =
    useGetStatisticsAllSearch(searchParams);

  useEffect(() => {
    if (!school) return;
    form.reset({
      ...searchParams,
      schoolSub: school?.mySchoolSubList[0],
      schoolOid: school?.oid,
    });
    searchParamsNavigation(
      'search-total/tab-1',
      {
        ...searchParams,
        schoolSub: school?.mySchoolSubList[0],
        schoolOid: school?.oid,
      },
      true,
    );
  }, [school]);

  const onSubmit = (data: GetStatisticsAllSearchApiForm) => {
    searchParamsNavigation(
      'search-total/tab-1',
      { ...data, date: Date.now() },
      false,
    );
  };

  return (
    <FormProvider {...form}>
      {/* 검색/집계 - 전체계통집계(기본 화면), 학년,반,월별 집계(학년) */}
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='검색/집계' menu2={'전체계통집계'} />
        <Filter onSubmit={onSubmit} />
        <List
          getStatisticsAllSearch={getStatisticsAllSearch}
          searchParams={searchParams}
        />
      </div>
    </FormProvider>
  );
};

export default SearchTotalTab1;
