import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { schoolInfo } from '../../../common/state';
import { useGetDiaryLogStatus } from '../../../hooks/diary/useGetDiaryLogStatus';
import {
  defaultGetDiaryLogStatusApiForm,
  GetDiaryLogStatusApiForm,
} from '../../../interface/diary';
import Filter from './features/Filter';
import List from './features/List';

const UsageStatusTab2 = () => {
  const school = useAtomValue(schoolInfo);
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    ...defaultGetDiaryLogStatusApiForm,
    schoolOid: school?.oid ?? null,
    hasStudent: 'true',
  });
  const form = useForm<GetDiaryLogStatusApiForm>({
    defaultValues: searchParams,
  });

  useEffect(() => {
    if (!school) return;
    form.reset({
      ...searchParams,
      schoolOid: school.oid,
    });
    searchParamsNavigation(
      'usage-status/tab-2',
      {
        ...searchParams,
        schoolOid: school.oid,
      },
      true,
    );
  }, [school]);

  const { data: getDiaryLogStatus, refetch } =
    useGetDiaryLogStatus(searchParams);

  const onSubmit = (data: GetDiaryLogStatusApiForm) => {
    searchParamsNavigation('usage-status/tab-2', data, true);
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
        <PageLocalNav menu1='이용현황' menu2='보건실 이용현황' />
        <Filter onSubmit={onSubmit} />
        <List getDiaryLogStatus={getDiaryLogStatus} />
      </div>
    </FormProvider>
  );
};

export default UsageStatusTab2;
