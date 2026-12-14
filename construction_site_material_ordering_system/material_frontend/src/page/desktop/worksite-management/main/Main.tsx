import { useAtomValue } from 'jotai';
import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { jwtInfo } from '../../../../common/state';
import { useGetSiteV2 } from '../../../../hooks/site/useGetSiteV2';
import {
  defaultGetSiteV2ApiForm,
  GetSiteV2ApiForm,
} from '../../../../interface/site';
import Filter from './features/Filter';
import List from './features/List';

const Main = () => {
  const jwt = useAtomValue(jwtInfo);
  const { searchParams, searchParamsNavigation } =
    useDynamicSearchParams<GetSiteV2ApiForm>(
      {
        ...defaultGetSiteV2ApiForm,
        gubun: '',
        companyId: Number(jwt?.companyInfo?.companyId),
      },
      ['pageNo'],
    );
  const form = useForm<GetSiteV2ApiForm>({ defaultValues: searchParams });

  const getSiteV2 = useGetSiteV2(searchParams);

  const onSubmit = (data: GetSiteV2ApiForm) => {
    searchParamsNavigation('worksite-management', { ...data, pageNo: 1 }, true);
    getSiteV2.refetch();
  };

  return (
    <FormProvider {...form}>
      <div className='main_contents_sec'>
        <Filter onSubmit={onSubmit} />
        <List getSiteV2={getSiteV2} searchParams={searchParams} />
      </div>
    </FormProvider>
  );
};

export default Main;
