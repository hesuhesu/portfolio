import { useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { LoadingWrapper } from '../../../../../../common/wrapper/LoadingWrapper';
import { useCustomerDetailCommonData } from '../../../features/CustomerDetailCommonDataProvider';
import useGetCustomerListeningRecords from '../../hooks/useGetCustomerListeningRecords';
import {
  CustomerListeningRecordFilter,
  CustomerListeningRecordRound,
  CustomerListeningRecordTab,
  LISTENING_RECORD_FILTER_OPTIONS,
} from '../../interface/listeningRecord';
import ListeningRecordDayCard from './ListeningRecordDayCard';
import ListeningRecordFilterBar from './ListeningRecordFilterBar';
import ListeningRecordRoundDetailModal from './ListeningRecordRoundDetailModal';
import ListeningRecordRoundTable from './ListeningRecordRoundTable';
import ListeningRecordSummary from './ListeningRecordSummary';

/** 고객 청취기록 탭 — 실전(일별 1~4차) / 연습(전체 테이블) */
export default function ListeningRecord() {
  const { id: customerId } = useParams();
  const [urlSearchParams] = useSearchParams();
  const lrFilter =
    (urlSearchParams.get('lrFilter') as CustomerListeningRecordFilter) ?? 'ALL';
  const lrTab =
    (urlSearchParams.get('lrTab') as CustomerListeningRecordTab) ?? 'ACTUAL';
  const [selectedRound, setSelectedRound] =
    useState<CustomerListeningRecordRound | null>(null);

  const { commonData, commonDataNavigation, defaultNavigateUrl } =
    useCustomerDetailCommonData();

  const { data, isLoading, isFetched, isError } =
    useGetCustomerListeningRecords(lrFilter);

  const filterLabel = useMemo(
    () =>
      LISTENING_RECORD_FILTER_OPTIONS.find(
        (option) => option.value === lrFilter,
      )?.label ?? '전체',
    [lrFilter],
  );

  const practiceRounds = data?.practiceRounds ?? [];

  const onFilterChange = (filter: CustomerListeningRecordFilter) => {
    commonDataNavigation(
      `${defaultNavigateUrl}/${customerId}`,
      { ...commonData, lrFilter: filter },
      false,
    );
  };

  const onTabChange = (tab: CustomerListeningRecordTab) => {
    commonDataNavigation(
      `${defaultNavigateUrl}/${customerId}`,
      { ...commonData, lrTab: tab },
      false,
    );
  };

  return (
    <>
      <ListeningRecordFilterBar
        periodValue={lrFilter}
        tabValue={lrTab}
        onPeriodChange={onFilterChange}
        onTabChange={onTabChange}
      />

      <LoadingWrapper isLoading={isLoading}>
        {!isFetched ? null : isError ? (
          <div className="card mycard norecords mt-20px">
            <div className="card-body">
              청취기록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.
            </div>
          </div>
        ) : !data?.hasAppCode ? (
          <div className="card mycard norecords mt-20px">
            <div className="card-body text-center f-14px text-muted py-4">
              모바일 앱코드가 발급되지 않아 청취기록을 조회할 수 없습니다.
              <br />
              앱코드를 발급한 뒤 다시 확인해 주세요.
            </div>
          </div>
        ) : lrTab === 'PRACTICE' ? (
          practiceRounds.length === 0 ? (
            <div className="card mycard mt-20px">
              <div className="card-body text-center f-14px text-muted py-4">
                {filterLabel} 기간에 조회된 연습 기록이 없습니다.
              </div>
            </div>
          ) : (
            <div className="card mycard mt-20px">
              <div className="card-body">
                <ListeningRecordRoundTable
                  rounds={practiceRounds}
                  onOpenDetail={setSelectedRound}
                  showSendTime={false}
                  showRecordDate
                />
              </div>
            </div>
          )
        ) : (
          <>
            <ListeningRecordSummary data={data} filterLabel={filterLabel} />

            {data.days.length === 0 ? (
              <div className="card mycard mt-20px">
                <div className="card-body text-center f-14px text-muted py-4">
                  {filterLabel} 기간에 조회된 1~4차 청취기록이 없습니다.
                </div>
              </div>
            ) : (
              data.days.map((day) => (
                <ListeningRecordDayCard
                  key={day.emaDate}
                  day={day}
                  onOpenDetail={setSelectedRound}
                />
              ))
            )}
          </>
        )}
      </LoadingWrapper>

      {selectedRound ? (
        <ListeningRecordRoundDetailModal
          round={selectedRound}
          onClose={() => setSelectedRound(null)}
        />
      ) : null}
    </>
  );
}
