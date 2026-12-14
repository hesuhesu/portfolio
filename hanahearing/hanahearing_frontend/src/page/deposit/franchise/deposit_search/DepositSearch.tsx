import { useAtomValue } from 'jotai';
import {
  franchiseBankAtom,
  franchiseIdAtom,
  franchiseNameAtom,
} from '../../../../common/state';
import Header from './features/Header';
import TabFilter from './features/TabFilter';
import { useEffect, useState } from 'react';
import { defaultGetDepositApiForm } from '../../interface/deposit';
import { useGetDeposit } from '../../hooks/useGetDeposit';
import { usePostDepositBalance } from '../../hooks/usePostDepositBalance';
import ListDetail from './features/ListDetail';
import AllList from './features/AllList';
import { useGetDepositDepositId } from '../../hooks/useGetDepositDepositId';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import { useGetPostpaidAmountFranchiseId } from '../../hooks/useGetPostpaidAmountFranchiseId';
import useGetReturnsDetail from '../../../returns/detail/hooks/useGetReturnsDetail';
import ListDetailRefund from './features/ListDetailRefund';

const DepositSearch = () => {
  const selectFranchiseId = useAtomValue(franchiseIdAtom);
  const selectFranchiseName = useAtomValue(franchiseNameAtom);
  const selectFranchiseBank = useAtomValue(franchiseBankAtom);
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams({
      ...defaultGetDepositApiForm,
      franchiseId: selectFranchiseId,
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

  const { data: getPostpaidAmountFranchiseId } =
    useGetPostpaidAmountFranchiseId(selectFranchiseId);
  const { data: postDepositBalance } = usePostDepositBalance(selectFranchiseId);

  // 헤더 센터 변경 시 예치금 조회 필터와 URL을 즉시 동기화해 자동 재조회한다.
  useEffect(() => {
    if (selectFranchiseId == null) return;
    if (searchParams.franchiseId === selectFranchiseId) return;

    setSearchParams((prev) => ({
      ...prev,
      franchiseId: selectFranchiseId,
      page: 1,
    }));
    handleSelectedData();
  }, [selectFranchiseId, searchParams.franchiseId, setSearchParams]);

  // 날짜/탭 변경 시 URL 이력을 push로 남겨 뒤로가기로 이전 조건 복원
  const setSearchParamsWithHistory = (nextParams: typeof searchParams) => {
    searchParamsNavigation('deposit/deposit_search', nextParams, false);
    setSearchParams(nextParams);
  };

  return (
    <>
      <h3 className="page_title mb-20px">예치금 조회</h3>
      <Header
        getPostpaidAmountFranchiseId={getPostpaidAmountFranchiseId}
        postDepositBalance={postDepositBalance}
        selectFranchiseName={selectFranchiseName}
        selectFranchiseBank={selectFranchiseBank}
      />
      <TabFilter
        searchParams={searchParams}
        setSearchParams={setSearchParamsWithHistory}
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
    </>
  );
};

export default DepositSearch;
