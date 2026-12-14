import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { Tooltip } from 'react-tooltip';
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

const TocareSpecialManagementTab1 = () => {
  const school = useAtomValue(schoolInfo);
  const { searchParams, searchParamsNavigation } = useDynamicSearchParams({
    ...defaultGetDiaryLogStatusApiForm,
    schoolOid: school?.oid ?? null,
    hasToCare: 'true',
    hasSpecial: 'true',
  });
  const form = useForm<GetDiaryLogStatusApiForm>({
    defaultValues: searchParams,
  });

  const { data: getDiaryLogStatus, refetch } =
    useGetDiaryLogStatus(searchParams);

  useEffect(() => {
    if (!school) return;
    form.reset({
      ...searchParams,
      schoolOid: school.oid,
      schoolSub: school.mySchoolSubList[0],
    });
    searchParamsNavigation(
      'tocare-special-management/tab-1',
      {
        ...searchParams,
        schoolOid: school.oid,
        schoolSub: school.mySchoolSubList[0],
      },
      true,
    );
  }, [school]);

  const onSubmit = (data: GetDiaryLogStatusApiForm) => {
    searchParamsNavigation('tocare-special-management/tab-1', data, true);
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
        <PageLocalNav menu1='이용현황' menu2='보건실 이용현황' />
        <Filter onSubmit={onSubmit} />
        <List getDiaryLogStatus={getDiaryLogStatus} />
      </div>
    </FormProvider>
  );
};

export default TocareSpecialManagementTab1;
