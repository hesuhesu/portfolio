import { useEffect } from 'react';
import Filter from './features/Filter';
import OrderList from './features/OrderList';
import { useGetFranchise } from '../../franchise/main/hooks/useGetFranchise';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import {
  defaultGetOrdersFranchiseIdListApiForm,
  GetOrdersFranchiseIdListApiForm,
} from '../interface/management';
import { useGetOrdersFranchiseIdList } from './hooks/useGetOrdersFranchiseIdList';
import { FormProvider, useForm } from 'react-hook-form';
import { useFranchiseIdForFilter } from '../../../common/hooks/useFranchiseIdForFilter';

const Search = () => {
  const {
    searchParams,
    setSearchParams: setSearchParamsBase,
    searchParamsNavigation,
  } = useDynamicSearchParams({
    ...defaultGetOrdersFranchiseIdListApiForm,
  });
  const { data: postOrdersFranchiseIdList } =
    useGetOrdersFranchiseIdList(searchParams);
  const { data: getFranchise } = useGetFranchise();

  const form = useForm<GetOrdersFranchiseIdListApiForm>({
    defaultValues: searchParams,
  });

  const { setSearchParams } = useFranchiseIdForFilter({
    searchParams,
    setSearchParams: setSearchParamsBase,
    setFormFranchiseId: (v) => form.setValue('franchiseId', v ?? -1),
    formFranchiseId: form.watch('franchiseId'),
    getFranchise,
  });

  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams]);

  const onSubmit = (data: GetOrdersFranchiseIdListApiForm) => {
    searchParamsNavigation(
      'mobile/order/search',
      {
        ...data,
        pageNo: 1,
      },
      false,
    );
    setSearchParams((prev) => ({ ...prev, ...data, pageNo: 1 }));
  };

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">주문 조회</h3>
      <Filter onSubmit={onSubmit} getFranchise={getFranchise} />
      <OrderList
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        postOrdersFranchiseIdList={postOrdersFranchiseIdList}
      />
    </FormProvider>
  );
};

export default Search;
