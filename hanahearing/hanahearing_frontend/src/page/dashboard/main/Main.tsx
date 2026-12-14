import { useAtomValue } from 'jotai';
import React, { useEffect } from 'react';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { franchiseIdAtom, franchiseNameAtom } from '../../../common/state';
import DashboardCalendar from '../features/DashboardCalendar';
import { useGetMainpageMemo } from '../hooks/useGetMainpageMemo';
import { usePostMainpageCalendar } from '../hooks/usePostMainpageCalendar';
import { defaultPostScheduleCalendarApiForm } from '../interface';

const Main: React.FC = () => {
  const selectfranchiseId = useAtomValue(franchiseIdAtom);
  const selectfranchiseName = useAtomValue(franchiseNameAtom);
  const { searchParams, setSearchParams } = useDynamicSearchParams({
    ...defaultPostScheduleCalendarApiForm,
    franchiseId: selectfranchiseId,
  });
  const { data: postMainpageCalendar } = usePostMainpageCalendar(searchParams);
  const { data: mainpageMemoList } = useGetMainpageMemo(searchParams);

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
      <h3 className="page_title mb-20px">대시보드</h3>

      {/* <Drawer /> */}
      <DashboardCalendar
        selectfranchiseId={selectfranchiseId}
        selectfranchiseName={selectfranchiseName}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        postMainpageCalendar={postMainpageCalendar}
        mainpageMemoList={mainpageMemoList ?? []}
      />
    </>
  );
};

export default Main;
