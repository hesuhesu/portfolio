import Filter from './features/Filter';
import IncomingList from './features/IncomingList';
import {
  defaultGetIncomingApiForm,
  GetIncomingApiForm,
} from '../interface/management';
import { useGetIncoming } from './hooks/useGetIncoming';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useGetFranchise } from '../../franchise/main/hooks/useGetFranchise';
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useFranchiseIdForFilter } from '../../../common/hooks/useFranchiseIdForFilter';

const Search = () => {
  const { data: getFranchise } = useGetFranchise();
  const {
    searchParams,
    setSearchParams: setSearchParamsBase,
    searchParamsNavigation,
  } = useDynamicSearchParams({
    ...defaultGetIncomingApiForm,
    franchiseId: null,
  });
  const { data: getIncoming } = useGetIncoming(searchParams);

  const form = useForm<GetIncomingApiForm>({
    defaultValues: {
      ...searchParams,
    },
  });

  const { setSearchParams } = useFranchiseIdForFilter({
    searchParams,
    setSearchParams: setSearchParamsBase,
    setFormFranchiseId: (v) => form.setValue('franchiseId', v),
    formFranchiseId: form.watch('franchiseId'),
    getFranchise: getFranchise ?? undefined,
  });

  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams]);

  const onSubmit = (formData: GetIncomingApiForm) => {
    searchParamsNavigation(
      'incoming/search',
      {
        ...formData,
        pageNo: 1,
      },
      false,
    );
    setSearchParams(
      (prev) => ({ ...prev, ...formData, pageNo: 1 }) as typeof prev,
    );
  };

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">입고조회</h3>
      <Filter onSubmit={onSubmit} getFranchise={getFranchise} />
      <IncomingList
        getIncoming={getIncoming}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
      />
    </FormProvider>
  );
};

export default Search;
