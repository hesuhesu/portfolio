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

  useEffect(() => {
    if (selectfranchiseId && searchParams.franchiseId === null) {
      setSearchParams((prev) => ({
        ...prev,
        franchiseId: selectfranchiseId,
      }));
    }
  }, [selectfranchiseId]);

  useEffect(() => {
    setSearchParams({ ...searchParams, franchiseId: selectfranchiseId });
  }, [selectfranchiseId]);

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
