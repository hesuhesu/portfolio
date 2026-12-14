import { useEffect, useState } from 'react';
import Header from './features/Header';
import ListDetail from './features/ListDetail';
import TabFilter from './features/TabFilter';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom, franchiseNameAtom } from '../../../../common/state';
import AllList from './features/AllList';
import List1 from './features/List1';
import List2 from './features/List2';
import { useDynamicSearchParams } from '../../../../common/hooks/useDynamicSearchParams';
import {
  defaultGetPostpaidFranchiseIdApiForm,
  GetPostpaidFranchiseIdFormItem,
} from '../../interface/post_deposit';
import { useGetPostpaidFranchiseId } from '../../hooks/useGetPostpaidFranchiseId';
import { useGetPostpaidAmountFranchiseId } from '../../hooks/useGetPostpaidAmountFranchiseId';
import { useGetPostpaidPostpaidHqInvoiceId } from '../../hooks/useGetPostpaidPostpaidHqInvoiceId';

const PostDepositSearch = () => {
  const selectfranchiseId = useAtomValue(franchiseIdAtom);
  const selectfranchiseName = useAtomValue(franchiseNameAtom);
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams({
      ...defaultGetPostpaidFranchiseIdApiForm,
      franchiseId: selectfranchiseId,
    });
  const [selectedIds, setSelectedIds] = useState<
    GetPostpaidFranchiseIdFormItem[]
  >([]);
  const [postDepositId, setPostDepositId] =
    useState<GetPostpaidFranchiseIdFormItem | null>(null);

  const { data: getPostpaidAmountFranchiseId } =
    useGetPostpaidAmountFranchiseId(selectfranchiseId);
  const { data: getPostpaidFranchiseId } =
    useGetPostpaidFranchiseId(searchParams);
  // const { data: getPostpaidAmountFranchiseId } =
  //   useGetPostpaidAmountFranchiseId(selectfranchiseId);
  const { data: getPostpaidPostpaidHqInvoiceId } =
    useGetPostpaidPostpaidHqInvoiceId(postDepositId?.hqInvoiceId || null);

  useEffect(() => {
    if (postDepositId) setPostDepositId(null);
  }, [searchParams?.isActive]);

  // 헤더 센터 변경 시 후입금 조회 필터와 URL을 즉시 동기화해 자동 재조회한다.
  useEffect(() => {
    if (selectfranchiseId == null) return;
    if (searchParams.franchiseId === selectfranchiseId) return;

    setSearchParams((prev) => ({
      ...prev,
      franchiseId: selectfranchiseId,
      pageNo: 1,
    }));
    setPostDepositId(null);
    setSelectedIds([]);
  }, [selectfranchiseId, searchParams.franchiseId, setSearchParams]);

  // 날짜/탭 변경 시 URL 이력을 push로 남겨 뒤로가기로 이전 조건 복원
  const setSearchParamsWithHistory = (nextParams: typeof searchParams) => {
    searchParamsNavigation('deposit/post_deposit_search', nextParams, false);
    setSearchParams(nextParams);
  };

  return (
    <>
      <h3 className="page_title mb-20px">후입금 조회</h3>
      <Header
        selectfranchiseName={selectfranchiseName}
        getPostpaidAmountFranchiseId={getPostpaidAmountFranchiseId || 0}
      />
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
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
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
    </>
  );
};

export default PostDepositSearch;
