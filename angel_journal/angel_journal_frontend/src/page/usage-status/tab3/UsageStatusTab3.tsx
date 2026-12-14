import { Tooltip } from 'react-tooltip';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import Filter from './features/Filter';
import List from './features/List';
import { FormProvider, useForm } from 'react-hook-form';
import { useAtomValue } from 'jotai';
import { schoolInfo } from '../../../common/state';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import {
  defaultGetUsageStatusStudentHospitalTransferApiForm,
  GetUsageStatusStudentHospitalTransferApiForm,
} from '../../../interface/usage-status';
import { useGetUsageStatusStudentHospitalTransfer } from '../../../hooks/usage-status/useGetUsageStatusStudentHospitalTransfer';
import { useEffect } from 'react';

const UsageStatusTab3 = () => {
  const school = useAtomValue(schoolInfo);
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    ...defaultGetUsageStatusStudentHospitalTransferApiForm,
    schoolOid: school?.oid ?? null,
  });
  const form = useForm<GetUsageStatusStudentHospitalTransferApiForm>({
    defaultValues: searchParams,
  });

  const { data: getUsageStatusStudentHospitalTransfer, refetch } =
    useGetUsageStatusStudentHospitalTransfer(searchParams);

  useEffect(() => {
    if (!school) return;

    const nextParams = {
      ...searchParams,
      schoolOid: school.oid ?? null,
    };

    // form 먼저 반영
    form.reset(nextParams);

    // URL 반영
    searchParamsNavigation('usage-status/tab-3', nextParams, true);
  }, [school]);

  const onSubmit = (data: GetUsageStatusStudentHospitalTransferApiForm) => {
    searchParamsNavigation('usage-status/tab-3', data, true);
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
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='이용현황' menu2='학생 병원이송 현황' />
        <Filter onSubmit={onSubmit} />
        <List
          getUsageStatusStudentHospitalTransfer={
            getUsageStatusStudentHospitalTransfer
          }
        />
      </div>
    </FormProvider>
  );
};

export default UsageStatusTab3;
