import { useAtomValue } from 'jotai';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import Filter from './features/Filter';
import List from './features/List';
import { schoolInfo } from '../../../common/state';
import { FormProvider, useForm } from 'react-hook-form';
import {
  defaultGetStatisticsGradeSearchApiForm,
  GetStatisticsGradeSearchApiForm,
} from '../../../interface/statistics';
import { useGetStatisticsGradeSearch } from '../../../hooks/statistics/useGetStatisticsGradeSearch';
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';

const SearchTotalTab2 = () => {
  const school = useAtomValue(schoolInfo);
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    ...defaultGetStatisticsGradeSearchApiForm,
    schoolOid: school?.oid ?? null,
    schoolSub: String(school?.mySchoolSubList[0]),
  });
  const form = useForm<GetStatisticsGradeSearchApiForm>({
    defaultValues: searchParams,
  });
  const { data: getStatisticsGradeSearch, refetch } =
    useGetStatisticsGradeSearch(searchParams);

  useEffect(() => {
    if (!school) return;
    form.reset({
      ...searchParams,
      schoolSub: school?.mySchoolSubList[0],
      schoolOid: school?.oid,
    });
    searchParamsNavigation(
      'search-total/tab-2',
      {
        ...searchParams,
        schoolSub: school?.mySchoolSubList[0],
        schoolOid: school?.oid,
      },
      true,
    );
  }, [school]);

  const qc = useQueryClient();

  const onSubmit = (data: GetStatisticsGradeSearchApiForm) => {
    searchParamsNavigation(
      'search-total/tab-2',
      { ...data, date: Date.now() },
      false,
    );
  };

  return (
    <FormProvider {...form}>
      {/* 검색/집계 - 전체계통집계(기본 화면), 학년,반,월별 집계(학년) */}
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='검색/집계' menu2={'학년도, 반, 월 집계'} />
        <Filter onSubmit={onSubmit} />
        <List
          searchParams={searchParams}
          getStatisticsGradeSearch={getStatisticsGradeSearch}
        />
      </div>
    </FormProvider>
  );
};

export default SearchTotalTab2;
