import { useEffect, useState } from 'react';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import Filter from './features/Filter';
import List from './features/List';
import {
  defaultGetHqProcessHistoryApiForm,
  GetHqProcessHistoryApiForm,
} from './interface';
import { useGetFranchise } from '../../franchise/main/hooks/useGetFranchise';
import { FormProvider, useForm } from 'react-hook-form';
import { useGetHqProcessHistory } from './hooks/useGetHqProcessHistory';
import { useGetFranchiseFranchiseIdAllUsers } from '../../incoming/modify/hooks/useGetFranchiseFranchiseIdAllUsers';
import { useFranchiseIdForFilter } from '../../../common/hooks/useFranchiseIdForFilter';

const Main = () => {
  const [fixedFranchiseId, setFixedFranchiseId] = useState<string>('-1');
  const {
    searchParams,
    setSearchParams: setSearchParamsBase,
    searchParamsNavigation,
  } = useDynamicSearchParams({
    ...defaultGetHqProcessHistoryApiForm,
    franchiseId: '',
  });
  const form = useForm<GetHqProcessHistoryApiForm>({
    defaultValues: searchParams,
  });
  const { data: getHqProcessHistory } = useGetHqProcessHistory(searchParams);
  const { data: getFranchise } = useGetFranchise();
  const { data: getFranchiseFranchiseIdAllUsers } =
    useGetFranchiseFranchiseIdAllUsers(Number(fixedFranchiseId));

  const { setSearchParams } = useFranchiseIdForFilter({
    searchParams,
    setSearchParams: setSearchParamsBase,
    setFormFranchiseId: (v) =>
      form.setValue('franchiseId', v === null ? '-1' : String(v)),
    formFranchiseId: form.watch('franchiseId'),
    getFranchise: getFranchise ?? undefined,
  });

  useEffect(() => {
    if (!form.watch('franchiseId')) return;
    setFixedFranchiseId(String(form.watch('franchiseId')));
  }, [form.watch('franchiseId')]);

  useEffect(() => {
    if (!getFranchiseFranchiseIdAllUsers) return;
    form.setValue('chargeId', '');
  }, [getFranchiseFranchiseIdAllUsers]);

  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams]);

  const onSubmit = (data: GetHqProcessHistoryApiForm) => {
    searchParamsNavigation('hq_processing', { ...data, pageNo: 1 }, false);
    setSearchParams(
      (prev) => ({ ...prev, ...data, pageNo: '1' }) as typeof prev,
    );
  };

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">본부처리내역 </h3>
      <Filter
        onSubmit={onSubmit}
        getFranchise={getFranchise}
        getFranchiseFranchiseIdAllUsers={getFranchiseFranchiseIdAllUsers}
      />
      <List
        data={getHqProcessHistory}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
      />
    </FormProvider>
  );
};

export default Main;
