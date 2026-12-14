import List from './features/List';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useQnAList } from '../hooks/useQnAList';
import { defaultQnAListApiForm } from '../interface';
import { jwtInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import { LoadingWrapper } from '../../../../common/wrapper/LoadingWrapper';
import Filter from './features/Filter';
import { FormProvider, useForm } from 'react-hook-form';
import type { QnAListApiForm } from '../interface';
import { useGetFranchise } from '../../../franchise/main/hooks/useGetFranchise';
import { useFranchiseIdForFilter } from '../../../../common/hooks/useFranchiseIdForFilter';

const Main = () => {
  const jwt = useAtomValue(jwtInfo);

  const {
    searchParams,
    setSearchParams: setSearchParamsBase,
    searchParamsNavigation,
  } = useDynamicSearchParams<QnAListApiForm>(
    { ...defaultQnAListApiForm, franchiseId: null },
    [],
    undefined,
  );

  const form = useForm<QnAListApiForm>({
    defaultValues: searchParams,
  });

  const { data: getFranchise } = useGetFranchise();

  const { setSearchParams } = useFranchiseIdForFilter({
    searchParams,
    setSearchParams: setSearchParamsBase,
    setFormFranchiseId: (v) => form.setValue('franchiseId', v),
    formFranchiseId: form.watch('franchiseId'),
    getFranchise: getFranchise ?? undefined,
    missingFranchiseIdMeansAll: true,
  });

  const {
    data: boardDataList,
    isLoading,
    isFetching,
  } = useQnAList(searchParams);

  const handleSearchParamsNavigation = (
    path: string,
    queryObj: Partial<Record<string, unknown>>,
    replace?: boolean,
  ) => {
    searchParamsNavigation(path, queryObj, replace);
    setSearchParams((prev) => ({ ...prev, ...queryObj }));
  };

  return (
    <LoadingWrapper isLoading={isLoading || isFetching}>
      <h3 className="page_title mb-20px">1:1 문의</h3>

      {jwt?.role === '1' && (
        <FormProvider {...form}>
          <Filter
            searchParams={searchParams}
            setSearchParams={setSearchParams}
            searchParamsNavigation={handleSearchParamsNavigation}
            getFranchise={getFranchise}
          />
        </FormProvider>
      )}

      <div className="tab-content">
        <div className="card mycard">
          <div className="card-body">
            <h3 className="card_heading mb-20px">1:1 문의 내역 목록</h3>

            <List
              boardDataList={boardDataList}
              searchParams={searchParams}
              setSearchParams={setSearchParams}
            />
          </div>
        </div>
      </div>
    </LoadingWrapper>
  );
};

export default Main;
