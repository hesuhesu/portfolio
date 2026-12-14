import Header from './features/Header';
import TabFilter from './features/TabFilter';
import { useEffect, useState } from 'react';
import {
  defaultGetDepositApiForm,
  GetDepositApiForm,
} from '../../interface/deposit';
import { useGetDeposit } from '../../hooks/useGetDeposit';
import AllList from './features/AllList';
import { useGetDepositDepositId } from '../../hooks/useGetDepositDepositId';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useGetFranchise } from '../../../franchise/main/hooks/useGetFranchise';
import { FormProvider, useForm } from 'react-hook-form';
import useGetReturnsDetail from '../../../returns/detail/hooks/useGetReturnsDetail';
import ListDetail from './features/ListDetail';
import ListDetailRefund from './features/ListDetailRefund';
import { useFranchiseIdForFilter } from '../../../../common/hooks/useFranchiseIdForFilter';

const DepositSearchHQ = () => {
  const {
    searchParams,
    setSearchParams: setSearchParamsBase,
    searchParamsNavigation,
  } = useDynamicSearchParams(
    {
      ...defaultGetDepositApiForm,
    },
    [],
    false,
  );
  const form = useForm<GetDepositApiForm>({
    defaultValues: searchParams,
  });

  const [selectedData, setSelectedData] = useState<{
    id: number | null;
    type: string | null;
  }>({
    id: null,
    type: null,
  });
  const handleSelectedData = (data?: { id: number; type: string }) => {
    if (data) {
      setSelectedData({
        id: data.id,
        type: data.type,
      });
    } else {
      setSelectedData({
        id: null,
        type: null,
      });
    }
  };

  const { data: getDeposit } = useGetDeposit(searchParams);

  const { data: getDepositDepositId } = useGetDepositDepositId(
    selectedData.id,
    !!selectedData.id && selectedData.type === 'SPEND',
  );
  const { data: getReturnsDetailApiData } = useGetReturnsDetail(
    selectedData.id ?? 0,
    () => {},
    !!selectedData.id && selectedData.type === 'REFUND',
  );

  const { data: getFranchise } = useGetFranchise();

  const { setSearchParams } = useFranchiseIdForFilter({
    searchParams,
    setSearchParams: setSearchParamsBase,
    setFormFranchiseId: (v) => form.setValue('franchiseId', v),
    formFranchiseId: form.watch('franchiseId'),
    getFranchise: getFranchise ?? undefined,
  });

  useEffect(() => {
    handleSelectedData();
  }, [searchParams?.franchiseId]);

  // searchParams(URL)가 바뀔 때마다 폼 동기화 (뒤로가기 시 franchiseId 포함 복원)
  useEffect(() => {
    form.reset(searchParams);
  }, [searchParams, form]);

  const onSubmit = (data: GetDepositApiForm) => {
    searchParamsNavigation(
      'deposit/deposit_search_hq',
      { ...data, page: 1 },
      false,
    );
    setSearchParams((prev) => ({ ...prev, ...data, page: 1 }));
  };

  return (
    <FormProvider {...form}>
      <h3 className="page_title mb-20px">예치금 조회</h3>
      <Header onSubmit={onSubmit} getFranchise={getFranchise} />

      <TabFilter
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        setSelectDepositId={handleSelectedData}
      />

      <AllList
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        getDeposit={getDeposit}
        selectDepositId={selectedData.id}
        setSelectDepositId={handleSelectedData}
      />

      {selectedData.type === 'SPEND' && getDepositDepositId && (
        <ListDetail getDepositDepositId={getDepositDepositId} />
      )}

      {selectedData.type === 'REFUND' && getReturnsDetailApiData && (
        <ListDetailRefund getReturnsDetailApiData={getReturnsDetailApiData} />
      )}
    </FormProvider>
  );
};

export default DepositSearchHQ;
