import { useAtomValue } from 'jotai';
import { CalendarSection } from '../features/CalendarSection';
import { DetailSection } from '../features/DetailSection';
import { useGetExperience } from '../hooks/useGetExperience';
import { franchiseIdAtom } from '../../../common/state';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { defaultExperienceRequest } from '../interface';
import { useEffect, useRef } from 'react';
import { useGetExperienceId } from '../hooks/useGetExperienceId';
import { CustomerDetailCommonDataProvider } from '../../customer/detail/features/CustomerDetailCommonDataProvider';

const Main = () => {
  const selectfranchiseId = useAtomValue(franchiseIdAtom);
  const prevFranchiseIdRef = useRef<number | null>(null);
  const { searchParams, setSearchParams } = useDynamicSearchParams({
    ...defaultExperienceRequest,
    franchiseId: selectfranchiseId ?? defaultExperienceRequest.franchiseId,
  });
  const { data: getExperience } = useGetExperience({
    month: searchParams.month,
    franchiseId: searchParams.franchiseId,
  });
  const { data: getExperienceId } = useGetExperienceId(searchParams.id ?? 0);
  // 센터 변경 시에만 상세 id 초기화 (최초 마운트·상세보기 진입 시 URL id 유지)
  useEffect(() => {
    if (selectfranchiseId == null) return;
    const nextFranchiseId = Number(selectfranchiseId);
    const prevFranchiseId = prevFranchiseIdRef.current;
    if (prevFranchiseId === nextFranchiseId) return;

    setSearchParams((prev) => ({
      ...prev,
      franchiseId: nextFranchiseId,
      ...(prevFranchiseId != null ? { id: 0 } : {}),
    }));
    prevFranchiseIdRef.current = nextFranchiseId;
  }, [selectfranchiseId]);
  // useEffect(() => {
  //   setSearchParams({
  //     ...searchParams,
  //     id: 0,
  //   });
  // }, [getExperience]);
  return (
    <CustomerDetailCommonDataProvider
      paramExcludeKeys={['customerId', 'btn', 'search']}
      defaultNavigateUrl={'trial'}
    >
      <h3 className="page_title mb-20px">T 착용 관리</h3>
      <div className="row">
        <CalendarSection
          searchParams={searchParams}
          getExperience={getExperience}
          setSearchParams={setSearchParams}
        />
        <DetailSection
          getExperienceId={getExperienceId}
          setSearchParams={setSearchParams}
        />
      </div>
    </CustomerDetailCommonDataProvider>
  );
};

export default Main;
