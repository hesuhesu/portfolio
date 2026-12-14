import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { schoolInfo } from '../../../common/state';
import { useGetStatisticsCategorySearch } from '../../../hooks/statistics/useGetStatisticsCategorySearch';
import {
  defaultGetStatisticsCategorySearchApiForm,
  GetStatisticsCategorySearchApiForm,
  GetStatisticsCategorySearchApiFormSelectedSymptoms,
} from '../../../interface/statistics';
import Filter from './features/Filter';
import List from './features/List';

const SearchTotalTab5 = () => {
  const school = useAtomValue(schoolInfo);

  const [rows, setRows] = useState<
    GetStatisticsCategorySearchApiFormSelectedSymptoms[]
  >([]);

  const { searchParams, searchParamsNavigation } = useDynamicSearchParams(
    {
      ...defaultGetStatisticsCategorySearchApiForm,
      // selectedSymptoms is an array of objects; override to satisfy SupportedType constraint
      selectedSymptoms: [] as any,
      schoolOid: school?.oid ?? null,
      schoolSub: String(school?.mySchoolSubList[0]),
    },
    ['selectedSymptoms'],
  );
  const form = useForm<GetStatisticsCategorySearchApiForm>({
    defaultValues: searchParams,
  });

  const { data: getStatisticsCategorySearch, refetch } =
    useGetStatisticsCategorySearch({
      ...searchParams,
      selectedSymptoms: rows, // ← rows 를 override 하여 API에 포함
    });

  // useEffect(() => {
  //   if (!school) return;
  //   form.reset({
  //     ...searchParams,
  //     schoolOid: school?.oid ?? null,
  //     schoolSub: String(school?.mySchoolSubList[0]),
  //   });
  //   searchParamsNavigation(
  //     'search-total/tab-5',
  //     {
  //       ...searchParams,
  //       schoolOid: school?.oid ?? null,
  //       schoolSub: String(school?.mySchoolSubList[0]),
  //     },
  //     true,
  //   );
  // }, [school]);
  useEffect(() => {
    if (!school) return;

    const defaultSub =
      searchParams.schoolSub ?? String(school.mySchoolSubList[0]);

    form.reset({
      ...searchParams,
      schoolOid: school.oid,
      schoolSub: defaultSub,
    });

    searchParamsNavigation(
      'search-total/tab-5',
      {
        ...searchParams,
        schoolOid: school.oid,
        schoolSub: defaultSub,
      },
      true,
    );
  }, [school]);

  const onSubmit = (data: GetStatisticsCategorySearchApiForm) => {
    searchParamsNavigation(
      'search-total/tab-5',
      {
        ...data,
        schoolOid: school?.oid ?? null,
        selectedSymptoms: rows,
        date: Date.now(),
      },
      true,
    );
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='검색/집계' menu2='질환(병명)별 집계' />
        <Filter onSubmit={onSubmit} rows={rows} setRows={setRows} />
        <List
          searchParams={searchParams}
          getStatisticsCategorySearch={getStatisticsCategorySearch}
        />
      </div>
    </FormProvider>
  );
};

export default SearchTotalTab5;
