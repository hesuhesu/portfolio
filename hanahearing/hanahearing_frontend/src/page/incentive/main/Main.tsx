import { FormProvider, useForm } from 'react-hook-form';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import Filter from './features/Filter';
import List from './features/List';
import { useGetIncentive } from './hooks/useGetIncentive';
import { defaultGetIncentiveApiForm, GetIncentiveApiForm } from './interface';
import { franchiseIdAtom } from '../../../common/state';
import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
import { useGetIncentiveTotal } from './hooks/useGetIncentiveTotal';

const Main = () => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams({
      ...defaultGetIncentiveApiForm,
      franchiseId: franchiseId,
    });
  const { data: getIncentive } = useGetIncentive(searchParams);
  const { data: getIncentiveTotal } = useGetIncentiveTotal(searchParams);

  const form = useForm<GetIncentiveApiForm>({
    defaultValues: searchParams,
  });

  useEffect(() => {
    if (franchiseId == null) return;
    if (searchParams.franchiseId === franchiseId) return;
    setSearchParams((prev) => ({
      ...prev,
      franchiseId: franchiseId,
      pageNo: 1,
    }));
  }, [franchiseId, searchParams.franchiseId, setSearchParams]);

  // 뒤로가기/앞으로가기 등 URL 쿼리 변경 시 요청일자/센터/페이지를 폼과 동기화
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  const onSubmit = (data: GetIncentiveApiForm) => {
    searchParamsNavigation('incentive', { ...data, pageNo: 1 }, false);
  };

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">인센티브조회</h3>
      <Filter onSubmit={onSubmit} getIncentiveTotal={getIncentiveTotal} />
      <List
        data={getIncentive}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
      />
    </FormProvider>
  );
};

export default Main;
