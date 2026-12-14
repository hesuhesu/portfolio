import { useEffect } from 'react';
import { defaultGetOrdersFranchiseIdListApiForm } from '../interface/management';
import Filter from './features/Filter';
import OrderList from './features/OrderList';
import { franchiseIdAtom } from '../../../common/state';
import { useAtomValue } from 'jotai';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { useGetOrdersFranchiseIdList } from './hooks/useGetOrdersFranchiseIdList';

const Management = () => {
  // const [params] = useSearchParams();
  const selectfranchiseId = useAtomValue(franchiseIdAtom);
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams({
      ...defaultGetOrdersFranchiseIdListApiForm,
      franchiseId: selectfranchiseId,
    });
  const { data: postOrdersFranchiseIdList } =
    useGetOrdersFranchiseIdList(searchParams);

  // 헤더 센터 변경 시 주문목록 필터와 URL을 즉시 동기화해 자동 재조회한다.
  useEffect(() => {
    if (selectfranchiseId == null) return;
    if (searchParams.franchiseId === selectfranchiseId) return;

    setSearchParams((prev) => ({
      ...prev,
      franchiseId: selectfranchiseId,
      pageNo: 1,
    }));
  }, [selectfranchiseId, searchParams.franchiseId, setSearchParams]);

  return (
    <>
      <h3 className="page_title mb-20px">주문관리</h3>
      <Filter
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        selectfranchiseId={selectfranchiseId}
        searchParamsNavigation={searchParamsNavigation}
      />
      <OrderList
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        postOrdersFranchiseIdList={postOrdersFranchiseIdList}
      />
    </>
  );
};

export default Management;
