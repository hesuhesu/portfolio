import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import PageLocalNav from '../../../common/components/basic/PageLocalNav';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { schoolInfo } from '../../../common/state';
import { useGetWorker } from '../../../hooks/worker/useGetWorker';
import {
  defaultGetWorkerApiForm,
  GetWorkerApiForm,
} from '../../../interface/worker';
import Filter from './features/Filter';
import List from './features/List';

const BasicDataTab2 = () => {
  const school = useAtomValue(schoolInfo);

  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams({
      ...defaultGetWorkerApiForm,
    });
  const form = useForm<GetWorkerApiForm>({
    defaultValues: searchParams,
  });

  const { data: getWorker, isFetching, refetch } = useGetWorker(searchParams);

  useEffect(() => {
    if (school) {
      const newParams = {
        ...searchParams,
        schoolOid: school?.oid,
      };

      searchParamsNavigation('basic-data/tab-2', newParams, false);

      // form 값도 업데이트
      form.reset(newParams);
    }
  }, [school, searchParams]);

  const onSubmit = (data: GetWorkerApiForm) => {
    // Use a string key and pass the form data as the options object
    searchParamsNavigation('basic-data/tab-2', { ...data }, false);
    refetch();
  };

  return (
    <FormProvider {...form}>
      <div className='common_page_wrap2'>
        <PageLocalNav menu1='기본자료' menu2='교직원 등록 및 현황' />
        <Filter onSubmit={onSubmit} />
        {isFetching ? (
          <div
            className='loading-message'
            style={{
              width: '100%',
              minHeight: '500px',
              display: 'flex',
              justifyContent: 'center', // 수평 중앙
              alignItems: 'center', // 수직 중앙
              textAlign: 'center',
              fontSize: '20px',
              fontWeight: '800',
            }}
          >
            로딩 중입니다. 잠시만 기다려주세요.
          </div>
        ) : (
          <List getWorker={getWorker} />
        )}
      </div>
    </FormProvider>
  );
};

export default BasicDataTab2;
