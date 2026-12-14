import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useGetAdmCompany } from '../../../../hooks/adm/useGetAdmCompany';
import {
  defaultGetAdmCompanyApiForm,
  GetAdmCompanyApiForm,
} from '../../../../interface/adm';
import Filter from './features/Filter';
import List from './features/List';

const Main = () => {
  const { searchParams, searchParamsNavigation } =
    useDynamicSearchParams<GetAdmCompanyApiForm>(defaultGetAdmCompanyApiForm, [
      'pageNo',
    ]);
  const form = useForm<GetAdmCompanyApiForm>({
    defaultValues: searchParams,
  });
  const getAdmCompany = useGetAdmCompany(searchParams);

  const onSubmit = (data: GetAdmCompanyApiForm) => {
    searchParamsNavigation('company-management', data, true);
    getAdmCompany.refetch();
  };

  return (
    <FormProvider {...form}>
      <div className='main_contents_sec'>
        <Filter onSubmit={onSubmit} />
        <List getAdmCompany={getAdmCompany} searchParams={searchParams} />
      </div>
    </FormProvider>
  );
};

export default Main;
