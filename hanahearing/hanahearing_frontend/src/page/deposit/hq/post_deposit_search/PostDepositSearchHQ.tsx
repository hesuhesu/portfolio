import Header from './features/Header';
import ListDetail from './features/ListDetail';
import TabFilter from './features/TabFilter';
import { useEffect, useState } from 'react';
import AllList from './features/AllList';
import List1 from './features/List1';
import List2 from './features/List2';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { FormProvider, useForm } from 'react-hook-form';
import { useGetFranchise } from '../../../franchise/main/hooks/useGetFranchise';
import {
  defaultGetPostpaidFranchiseIdApiForm,
  GetPostpaidFranchiseIdApiForm,
} from '../../interface/post_deposit';
import { useGetPostpaidFranchiseId } from '../../hooks/useGetPostpaidFranchiseId';
import { useGetPostpaidPostpaidHqInvoiceId } from '../../hooks/useGetPostpaidPostpaidHqInvoiceId';
import { useFranchiseIdForFilter } from '../../../../common/hooks/useFranchiseIdForFilter';

export const PostDepositSearchHQ = () => {
  const {
    searchParams,
    setSearchParams: setSearchParamsBase,
    searchParamsNavigation,
  } = useDynamicSearchParams({
    ...defaultGetPostpaidFranchiseIdApiForm,
  });
  const [postDepositId, setPostDepositId] = useState<number | null>(null);
  const { data: getPostpaidFranchiseId } =
    useGetPostpaidFranchiseId(searchParams);
  const { data: getPostpaidPostpaidHqInvoiceId } =
    useGetPostpaidPostpaidHqInvoiceId(postDepositId);
  const { data: getFranchise } = useGetFranchise();

  const form = useForm<GetPostpaidFranchiseIdApiForm>({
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
    if (postDepositId) setPostDepositId(null);
  }, [searchParams?.isActive, searchParams?.franchiseId]);

  useEffect(() => {
    setSearchParams((prev) => ({ ...prev, page: 1 }));
  }, [postDepositId]);

  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  const onSubmit = (data: GetPostpaidFranchiseIdApiForm) => {
    searchParamsNavigation(
      'deposit/post_deposit_search_hq',
      { ...data, page: 1, isActive: null },
      false,
    );
    setSearchParams(
      (prev) =>
        ({
          ...prev,
          ...data,
          page: 1,
          isActive: null,
        }) as unknown as typeof prev,
    );
  };

  // 탭 변경 시 URL 이력을 push로 남겨 뒤로가기로 이전 조건 복원
  const setSearchParamsWithHistory = (nextParams: typeof searchParams) => {
    searchParamsNavigation('deposit/post_deposit_search_hq', nextParams, false);
    setSearchParams(nextParams);
  };

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">후입금 조회</h3>
      <Header onSubmit={onSubmit} getFranchise={getFranchise} />
      <TabFilter
        searchParams={searchParams}
        setSearchParams={setSearchParamsWithHistory}
      />
      {searchParams?.isActive === '' && (
        <AllList
          searchParams={searchParams}
          setSearchParams={setSearchParams}
          getPostpaidFranchiseId={getPostpaidFranchiseId}
          postDepositId={postDepositId}
          setPostDepositId={setPostDepositId}
        />
      )}
      {String(searchParams?.isActive) === 'false' && (
        <List1
          searchParams={searchParams}
          setSearchParams={setSearchParams}
          getPostpaidFranchiseId={getPostpaidFranchiseId}
          postDepositId={postDepositId}
          setPostDepositId={setPostDepositId}
        />
      )}
      {String(searchParams?.isActive) === 'true' && (
        <List2
          searchParams={searchParams}
          setSearchParams={setSearchParams}
          getPostpaidFranchiseId={getPostpaidFranchiseId}
        />
      )}
      {postDepositId && (
        <ListDetail
          getPostpaidPostpaidHqInvoiceId={getPostpaidPostpaidHqInvoiceId}
        />
      )}
    </FormProvider>
  );
};

export default PostDepositSearchHQ;
