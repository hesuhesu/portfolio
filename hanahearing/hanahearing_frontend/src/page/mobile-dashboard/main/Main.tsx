import { useAtomValue } from 'jotai';
import React, { useEffect } from 'react';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { franchiseIdAtom, franchiseNameAtom } from '../../../common/state';
import DashboardCalendar from '../features/DashboardCalendar';
import { usePostMainpageCalendar } from '../hooks/usePostMainpageCalendar';
import { defaultPostScheduleCalendarApiForm } from '../interface';
import dayjs from 'dayjs';

const Main: React.FC = () => {
  const selectfranchiseId = useAtomValue(franchiseIdAtom);
  const selectfranchiseName = useAtomValue(franchiseNameAtom);
  const { searchParams, setSearchParams } = useDynamicSearchParams({
    ...defaultPostScheduleCalendarApiForm,
    startDate: dayjs().format('YYYY-MM-DD'),
    endDate: dayjs().add(1, 'day').format('YYYY-MM-DD'),
    franchiseId: selectfranchiseId,
    viewDate: dayjs().format('YYYY-MM-DD'),
  });
  const { data: postMainpageCalendar } = usePostMainpageCalendar(searchParams);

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
      />
    </>
  );
};

export default Main;
