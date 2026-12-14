import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { schoolInfo } from '../../../common/state';
import { useGetStatisticsWaitSearch } from '../../../hooks/statistics/useGetStatisticsWaitSearch';
import {
  defaultGetStatisticsWaitSearchApiForm,
  GetStatisticsWaitSearchApiForm,
} from '../../../interface/statistics';
import Filter from './features/Filter';
import List from './features/List';

const SearchTotalTab7 = () => {
  const school = useAtomValue(schoolInfo);
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    ...defaultGetStatisticsWaitSearchApiForm,
    schoolOid: school?.oid ?? null,
  });
  const form = useForm<GetStatisticsWaitSearchApiForm>({
    defaultValues: searchParams,
  });
  const { data: getStatisticsWaitSearch, refetch } =
    useGetStatisticsWaitSearch(searchParams);

  useEffect(() => {
    if (!school) return;
    form.setValue('schoolOid', school?.oid);

    searchParamsNavigation(
      'search-total/tab-7',
      {
        ...form.getValues(),
        schoolOid: school?.oid,
      },
      true,
    );
  }, [school]);

  const onSubmit = (data: GetStatisticsWaitSearchApiForm) => {
    searchParamsNavigation(
      'search-total/tab-7',
      { ...data, date: Date.now() },
      true,
    );
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='검색/집계' menu2='대기자 전체 명단' />
        <Filter onSubmit={onSubmit} />
        <List getStatisticsWaitSearch={getStatisticsWaitSearch} />
      </div>
    </FormProvider>
  );
};

export default SearchTotalTab7;
