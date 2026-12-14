import { useEffect } from 'react';
import Filter from './features/Filter';
import IncomingList from './features/IncomingList';
import { defaultGetIncomingApiForm } from '../interface/management';
import { useGetIncoming } from './hooks/useGetIncoming';
import { franchiseIdAtom } from '../../../common/state';
import { useAtomValue } from 'jotai';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';

const Main = () => {
  const { searchParams, setSearchParams, searchParamsNavigation } =
    useDynamicSearchParams(defaultGetIncomingApiForm);
  const selectfranchiseId = useAtomValue(franchiseIdAtom);

  // const [searchParams, setSearchParams] = useState<GetIncomingApiForm>({
  //   ...defaultGetIncomingApiForm,
  //   franchiseId:
  //     selectfranchiseId || getFranchiseUserIdFranchise?.[0]?.franchiseId,
  // });

  const { data: getIncoming } = useGetIncoming(searchParams);

  // useEffect(() => {
  //   if (selectfranchiseId && searchParams.franchiseId === null) {
  //     setSearchParams((prev) => ({
  //       ...prev,
  //       franchiseId: selectfranchiseId,
  //     }));
  //   }
  // }, [selectfranchiseId]);

  // 헤더 센터 변경 시 입고관리 필터와 URL을 즉시 동기화해 자동 재조회한다.
  useEffect(() => {
    if (selectfranchiseId == null) return;
    // URL 파싱 과정에서 franchiseId가 문자열로 들어와도 숫자로 정규화해 비교한다.
    const normalizedFranchiseId =
      searchParams.franchiseId == null
        ? null
        : Number(searchParams.franchiseId);
    if (normalizedFranchiseId === selectfranchiseId) return;

    setSearchParams((prev) => ({
      ...prev,
      franchiseId: selectfranchiseId,
      pageNo: 1,
    }));
  }, [selectfranchiseId, searchParams.franchiseId, setSearchParams]);

  return (
    <>
      <h3 className="page_title mb-20px">입고관리</h3>
      <Filter
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        franchiseId={selectfranchiseId || null}
        searchParamsNavigation={searchParamsNavigation}
      />
      <IncomingList
        getIncoming={getIncoming}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
      />
    </>
  );
};

export default Main;
