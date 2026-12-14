import { useMemo, useRef } from 'react';
import { buildMemberApiSearchParams } from '../../../../common/utils/memberManagementFilter';
import { FormProvider, useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useExperienceGetMember } from '../_local/worksiteLocalHooks';
import {
  defaultGetMemberApiForm,
  GetMemberApiForm,
} from '../../../../interface/member';
import Filter from './features/Filter';
import List from './features/List';

const Member = () => {
  const { id } = useParams<{ id: string }>();
  const { searchParams, searchParamsNavigation } =
    useDynamicSearchParams<GetMemberApiForm>(
      {
        ...defaultGetMemberApiForm,
        siteId: Number(id),
        teamId: '',
        roleFilter: '',
        viewPriceFilter: '',
      },
      ['pageNo'],
    );
  const form = useForm<GetMemberApiForm>({ defaultValues: searchParams });

  const memberApiParams = useMemo(
    () => buildMemberApiSearchParams(searchParams),
    [searchParams],
  );

  const { data: getMember, refetch } = useExperienceGetMember(memberApiParams);

  const prevParamsRef = useRef(searchParams);

  const onSubmit = (data: GetMemberApiForm) => {
    const next = { ...data, pageNo: 1 };

    const isSame =
      JSON.stringify(prevParamsRef.current) === JSON.stringify(next);

    searchParamsNavigation(
      `experience-worksite-management/member/${id}`,
      next,
      true,
    );

    if (isSame) {
      refetch();
    }

    prevParamsRef.current = next;
  };

  return (
    <FormProvider {...form}>
      <div className='main_contents_sec'>
        <Filter onSubmit={onSubmit} />
        <List getMember={getMember} searchParams={searchParams} />
      </div>
    </FormProvider>
  );
};

export default Member;
