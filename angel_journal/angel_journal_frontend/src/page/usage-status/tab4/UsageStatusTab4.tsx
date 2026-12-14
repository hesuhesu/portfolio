import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { Tooltip } from 'react-tooltip';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { schoolInfo } from '../../../common/state';
import { useGetUsageStatusStudentHealthConsultation } from '../../../hooks/usage-status/useGetUsageStatusStudentHealthConsultation';
import {
  defaultGetUsageStatusStudentHealthConsultationApiForm,
  GetUsageStatusStudentHealthConsultationApiForm,
} from '../../../interface/usage-status';
import Filter from './features/Filter';
import List from './features/List';

const UsageStatusTab4 = () => {
  const school = useAtomValue(schoolInfo);
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    ...defaultGetUsageStatusStudentHealthConsultationApiForm,
    schoolOid: school?.oid ?? null,
  });
  const form = useForm<GetUsageStatusStudentHealthConsultationApiForm>({
    defaultValues: searchParams,
  });

  const { data: getUsageStatusStudentHealthConsultation, refetch } =
    useGetUsageStatusStudentHealthConsultation(searchParams);

  useEffect(() => {
    if (!school) return;

    const nextParams = {
      ...searchParams,
      schoolOid: school.oid ?? null,
    };

    // form 먼저 반영
    form.reset(nextParams);

    // URL 반영
    searchParamsNavigation('usage-status/tab-4', nextParams, true);
  }, [school]);

  const onSubmit = (data: GetUsageStatusStudentHealthConsultationApiForm) => {
    searchParamsNavigation('usage-status/tab-4', data, true);
    refetch();
  };

  return (
    <FormProvider {...form}>
      {/* <div
        className='tooltip_wrap tail_top mw-auto'
        style={{ position: 'absolute', right: '5%', bottom: '47%' }}
      >
        <p className='t-center f-400'>3명</p>
      </div> */}
      <Tooltip
        id='my-tooltip'
        place='bottom'
        opacity={1}
        noArrow={true}
        offset={-20}
        className='tooltip_wrap2 tail_top mw-auto'
      >
        <p className='t-center f-400'>3명</p>
      </Tooltip>

      <div className='common_page_wrap2'>
        <PageLocalNav menu1='이용현황' menu2='학생 건강상담 현황' />
        <Filter onSubmit={onSubmit} />
        <List
          getUsageStatusStudentHealthConsultation={
            getUsageStatusStudentHealthConsultation
          }
        />
      </div>
    </FormProvider>
  );
};

export default UsageStatusTab4;
