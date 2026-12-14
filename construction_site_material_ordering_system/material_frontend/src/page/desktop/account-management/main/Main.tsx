import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useGetAdmAccount } from '../../../../hooks/adm/useGetAdmAccount';
import {
  defaultGetAdmAccountApiForm,
  GetAdmAccountApiForm,
} from '../../../../interface/adm';
import Filter from './features/Filter';
import List from './features/List';

const Main = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const { searchParams, searchParamsNavigation } =
    useDynamicSearchParams<GetAdmAccountApiForm>(
      defaultGetAdmAccountApiForm,
      ['pageNo'],
      ['gubun'],
    );
  const form = useForm<GetAdmAccountApiForm>({
    defaultValues: searchParams,
  });
  const getAdmAccount = useGetAdmAccount(searchParams);

  const gubun = form.watch('gubun');

  useEffect(() => {
    setSelectedIds([]);
    searchParamsNavigation(
      'account-management',
      { ...searchParams, gubun },
      true,
    );
  }, [gubun]);

  return (
    <FormProvider {...form}>
      <div className='main_contents_sec'>
        <Filter />
        <List
          getAdmAccount={getAdmAccount}
          searchParams={searchParams}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
        />
      </div>
    </FormProvider>
  );
};

export default Main;
