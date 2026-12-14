import { FormProvider, set, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import Filter from './features/Filter';
import FrequencyListDetail from './features/FrequencyDetailList';
import FrequencyList from './features/FrequencyList';
import {
  defaultGetUsageStatusStudentHighFrequencyApiForm,
  GetUsageStatusStudentHighFrequencyApiForm,
  GetUsageStatusStudentHighFrequencyForm,
} from '../../../interface/usage-status';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { schoolInfo } from '../../../common/state';
import { useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';
import { useGetUsageStatusStudentHighFrequency } from '../../../hooks/usage-status/useGetUsageStatusStudentHighFrequency';

const UsageStatusTab1 = () => {
  const school = useAtomValue(schoolInfo);
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    ...defaultGetUsageStatusStudentHighFrequencyApiForm,
    schoolOid: school?.oid ?? null,
  });
  const form = useForm<GetUsageStatusStudentHighFrequencyApiForm>({
    defaultValues: searchParams,
  });

  const { data: getUsageStatusStudentHighFrequency, refetch } =
    useGetUsageStatusStudentHighFrequency(searchParams);

  useEffect(() => {
    if (!school) return;

    const nextParams = {
      ...searchParams,
      schoolOid: school.oid ?? null,
    };

    // form 먼저 반영
    form.reset(nextParams);

    // URL 반영
    searchParamsNavigation('usage-status/tab-1', nextParams, true);

    setSelectStudent(null);
  }, [school]);

  const onSubmit = (data: GetUsageStatusStudentHighFrequencyApiForm) => {
    setSelectStudent(null);
    searchParamsNavigation('usage-status/tab-1', data, true);
    refetch();
  };

  const [selectStudent, setSelectStudent] =
    useState<GetUsageStatusStudentHighFrequencyForm | null>(null);

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='이용현황' menu2='다빈도 이용학생 현황' />
        <Filter onSubmit={onSubmit} />
        <div className='flex_row_between g-20px'>
          <FrequencyList
            getUsageStatusStudentHighFrequency={
              getUsageStatusStudentHighFrequency
            }
            selectStudent={selectStudent}
            setSelectStudent={setSelectStudent}
          />
          <FrequencyListDetail selectStudent={selectStudent} />
        </div>
      </div>
    </FormProvider>
  );
};

export default UsageStatusTab1;
