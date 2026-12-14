import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import {
  defaultGetStatisticsEventApiForm,
  GetStatisticsEventApiForm,
} from '../../../interface/statistics';
import Filter from './features/Filter';
import List from './features/List';
import { useGetStatisticsEvent } from '../../../hooks/statistics/useGetStatisticsEvent';
import { useAtomValue } from 'jotai';
import { schoolInfo } from '../../../common/state';
import { useEffect } from 'react';
import useGetSchool from '../../../hooks/school/useGetSchool';

const SearchTotalTab6 = () => {
  const school = useAtomValue(schoolInfo);
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    ...defaultGetStatisticsEventApiForm,
    schoolOid: school?.oid ?? null,
    schoolSub: String(school?.mySchoolSubList[0]),
  });
  const form = useForm<GetStatisticsEventApiForm>({
    defaultValues: searchParams,
  });

  const { data: getStatisticsEvent, refetch } =
    useGetStatisticsEvent(searchParams);

  // const { data: getSchool } = useGetSchool(searchParams?.schoolOid || null);

  useEffect(() => {
    if (!school) return;
    form.reset({
      ...searchParams,
      schoolOid: school?.oid,
      schoolSub: String(school?.mySchoolSubList[0]),
    });
    searchParamsNavigation('search-total/tab-6', {
      ...searchParams,
      schoolOid: school?.oid,
      schoolSub: String(school?.mySchoolSubList[0]),
    });
  }, [school]);

  const onSubmit = (data: GetStatisticsEventApiForm) => {
    searchParamsNavigation(
      'search-total/tab-6',
      { ...data, date: Date.now() },
      true,
    );
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='검색/집계' menu2='행사검색' />
        <Filter onSubmit={onSubmit} />
        <List
          searchParams={searchParams}
          getStatisticsEvent={getStatisticsEvent}
          school={school}
        />
      </div>
    </FormProvider>
  );
};

export default SearchTotalTab6;
