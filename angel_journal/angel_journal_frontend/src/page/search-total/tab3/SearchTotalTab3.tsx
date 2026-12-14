import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import Filter from './features/Filter';
import List from './features/List';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { schoolInfo } from '../../../common/state';
import { useAtomValue } from 'jotai';
import {
  defaultGetStatisticsHospitalSearchApiForm,
  GetStatisticsHospitalSearchApiForm,
} from '../../../interface/statistics';
import { useEffect } from 'react';
import { useGetStatisticsHospitalSearch } from '../../../hooks/statistics/useGetStatisticsHospitalSearch';

const SearchTotalTab3 = () => {
  const school = useAtomValue(schoolInfo);
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    ...defaultGetStatisticsHospitalSearchApiForm,
    schoolOid: school?.oid ?? null,
    schoolSub: String(school?.mySchoolSubList[0]),
    transferType: 'G',
  });
  const form = useForm<GetStatisticsHospitalSearchApiForm>({
    defaultValues: searchParams,
  });

  const { data: getStatisticsHospitalSearch, refetch } =
    useGetStatisticsHospitalSearch(searchParams);

  useEffect(() => {
    if (!school) return;
    form.reset({
      ...defaultGetStatisticsHospitalSearchApiForm,
      schoolOid: school?.oid ?? null,
      schoolSub: String(school?.mySchoolSubList[0]),
    });
    searchParamsNavigation(
      'search-total/tab-3',
      {
        ...defaultGetStatisticsHospitalSearchApiForm,
        schoolOid: school?.oid ?? null,
        schoolSub: String(school?.mySchoolSubList[0]),
      },
      true,
    );
  }, [school]);

  const onSubmit = (data: GetStatisticsHospitalSearchApiForm) => {
    searchParamsNavigation(
      'search-total/tab-3',
      { ...data, date: Date.now() },
      true,
    );
  };

  return (
    <FormProvider {...form}>
      {/* 검색/집계 - 병원 이송 및 건강상담 집계(하단의 테이블은 학년도, 반, 월 집계의 각 테이블과 동일하여 학년, 반별 외 생략)
      병원 이송(학년도별), 건강상담(반별) */}

      <div className='common_page_wrap2'>
        <PageLocalNav menu1='검색/집계' menu2='병원 이송 및 건강상담 집계' />
        <Filter onSubmit={onSubmit} />
        <List
          searchParams={searchParams}
          getStatisticsHospitalSearch={getStatisticsHospitalSearch}
        />
      </div>
    </FormProvider>
  );
};

export default SearchTotalTab3;
