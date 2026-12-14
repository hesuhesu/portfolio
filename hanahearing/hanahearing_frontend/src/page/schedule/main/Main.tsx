import React, { useEffect } from 'react';
import Filter from '../features/Filter';
import CalendarSection from '../features/CalendarSection';
import CardSection from '../features/CardSection';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom } from '../../../common/state';
import { useDynamicSearchParams } from '../../../common/hooks/useDynamicSearchParams';
import { defaultScheduleApiForm } from '../interface';
import { usePostScheduleCard } from '../hooks/usePostScheduleCard';
import { CustomerDetailCommonDataProvider } from '../../customer/detail/features/CustomerDetailCommonDataProvider';
import { usePostScheduleCalendar } from '../hooks/usePostScheduleCalendar';
import dayjs from 'dayjs';
import ScrollButton from '../../../common/component/scrollButton/ScrollButton';

const Main = () => {
  const selectfranchiseId = useAtomValue(franchiseIdAtom);
  const { searchParams, setSearchParams } = useDynamicSearchParams({
    ...defaultScheduleApiForm,
    franchiseId: selectfranchiseId ?? defaultScheduleApiForm.franchiseId,
  });
  const today = dayjs().format('YYYY-MM-DD');
  const { data: postScheduleCard } = usePostScheduleCard({
    franchiseId: searchParams.franchiseId,
    keyword: searchParams.keyword,
    customerId: searchParams.customerId,
    userId: searchParams.userId[0],
    tab: searchParams.tab,
    date: searchParams.date || today,
  });
  const { data: postScheduleCalendar } = usePostScheduleCalendar({
    franchiseId: searchParams.franchiseId,
    userId: searchParams.userId,
    startDate: searchParams.startDate,
    endDate: searchParams.endDate,
  });

  // datesSet으로 채운 startDate/endDate는 prev 기준으로 유지 (클로저 spread 시 범위 초기화 방지)
  useEffect(() => {
    setSearchParams((prev) => ({
      ...prev,
      franchiseId: selectfranchiseId,
      customerId: null,
      userId: [],
    }));
  }, [selectfranchiseId]);

  return (
    <>
      <ScrollButton />
      <CustomerDetailCommonDataProvider
        paramExcludeKeys={['btn']}
        defaultNavigateUrl={'schedule'}
      >
        <h3 className="page_title mb-20px">일정 관리</h3>
        <div className="row">
          <div className="col-12 col-md-6">
            <Filter
              searchParams={searchParams}
              setSearchParams={setSearchParams}
              selectfranchiseId={selectfranchiseId}
            />
            <CalendarSection
              searchParams={searchParams}
              setSearchParams={setSearchParams}
              postScheduleCalendar={postScheduleCalendar}
            />
          </div>
          <CardSection
            searchParams={searchParams}
            setSearchParams={setSearchParams}
            postScheduleCard={postScheduleCard}
          />
        </div>
      </CustomerDetailCommonDataProvider>
    </>
  );
};

export default Main;
