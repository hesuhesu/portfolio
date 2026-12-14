import { ScheduleApiForm } from '../interface';
import React, { useEffect, useState } from 'react';
import CardRepair from '../../customer/detail/middle/features/cards/CardRepair';
import CardSale from '../../customer/detail/middle/features/cards/CardSale';
import CardConsultation from '../../customer/detail/middle/features/cards/CardConsultation';
import CardReserve from '../../customer/detail/middle/features/cards/CardReserve';
import dayjs from 'dayjs';
import CardExperience from '../../customer/detail/middle/features/cards/CardExperience';
import { useSearchParams } from 'react-router-dom';
import CardCall from '../../customer/detail/middle/features/cards/CardCall';
import { useGetCallHistoryCard } from '../hooks/useGetCallHistoryCard';
import { useAtomValue } from 'jotai';
import { franchiseIdAtom } from '../../../common/state';

interface CallStructure {
  franchiseId: number;
  date: string;
  tab: string;
}

const CardSection = ({
  searchParams,
  setSearchParams,
  postScheduleCard,
}: {
  searchParams: ScheduleApiForm;
  setSearchParams: React.Dispatch<React.SetStateAction<ScheduleApiForm>>;
  postScheduleCard: any;
}) => {
  const franchiseId = useAtomValue(franchiseIdAtom);
  // ✅ callData 초기값
  const [callData, setCallData] = useState<CallStructure>({
    franchiseId: Number(franchiseId),
    date: searchParams.date || dayjs().format('YYYY-MM-DD'),
    tab: searchParams.tab || '0',
  });
  const { data: getCallHistoryCard } = useGetCallHistoryCard(callData);

  const tabs = [
    { label: '전체', value: '0', icon: 'b_btn1.png', color: '#0163A1' },
    { label: '상담', value: '2', icon: 'b_btn2.png', color: '#0076FF' },
    { label: '판매', value: '3', icon: 'b_btn3.png', color: '#22C5AD' },
    { label: '수리', value: '4', icon: 'b_btn4.png', color: '#863DE6' },
    { label: '예약', value: '1', icon: 'b_btn5.png', color: '#FFBE0B' },
    { label: '전화', value: '6', icon: 'b_btn6.png', color: '#EE5454' },
  ];

  const today = dayjs().format('YYYY-MM-DD');
  const [urlSearchParams] = useSearchParams();

  // ✅ query string 값이 바뀌면 callData 업데이트
  useEffect(() => {
    setCallData({
      franchiseId: Number(franchiseId),
      date: searchParams.date || today,
      tab: searchParams.tab || '0',
    });
  }, [franchiseId, searchParams.date, searchParams.tab, today]);

  useEffect(() => {
    const navigateReserveId = urlSearchParams.get('rs') ?? '';
    const navigateConsultationId = urlSearchParams.get('c') ?? '';
    const navigateSaleId = urlSearchParams.get('s') ?? '';
    const navigateRepairId = urlSearchParams.get('rp') ?? '';
    const navigateExperienceId = urlSearchParams.get('ep') ?? '';

    if (postScheduleCard?.length > 0) {
      let el: any = null;

      if (navigateReserveId) {
        el = document.getElementById(`rs${navigateReserveId}`);
      } else if (navigateConsultationId) {
        el = document.getElementById(`c${navigateConsultationId}`);
      } else if (navigateSaleId) {
        el = document.getElementById(`s${navigateSaleId}`);
      } else if (navigateRepairId) {
        el = document.getElementById(`rp${navigateRepairId}`);
      } else if (navigateExperienceId) {
        el = document.getElementById(`ep${navigateExperienceId}`);
      }

      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [urlSearchParams, postScheduleCard]);

  return (
    <div className="col-12 col-md-6">
      <div
        className="bluebar_top justify-content-between"
        style={{
          backgroundColor:
            tabs.find((tab) => tab.value === searchParams.tab)?.color ||
            '#1C2E5E',
        }}
      >
        <div className="p-0">
          {dayjs(searchParams?.date || today).format('YYYY년 MM월 DD일')}
        </div>
        <div className="d-flex gap-6px">
          {tabs.map(({ label, value, icon }) => (
            <button
              key={value}
              className="btn btn-default p-0 m-0"
              onClick={() => {
                setSearchParams((prev) => ({ ...prev, tab: value }));
              }}
            >
              <img
                className="m-0"
                src={process.env.PUBLIC_URL + `/assets/icons/${icon}`}
                alt={label}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="col-12">
        {postScheduleCard?.length === 0 && searchParams.tab !== '6' ? (
          <div className="card mycard norecords mt-20px">
            <div className="card-body">등록된 데이터가 없습니다.</div>
          </div>
        ) : (
          <>
            {/* 기본 카드들 */}
            {postScheduleCard?.map((card: any) => {
              switch (card.dataType) {
                case 'reserve':
                  return (
                    <div key={`rs${card.reserveId}`} id={`rs${card.reserveId}`}>
                      <CardReserve
                        key={card.reserveId}
                        card={card}
                        showCustomerButton
                        hideEditButton
                      />
                    </div>
                  );
                case 'consultation':
                  return (
                    <div
                      key={`c${card.consultationId}`}
                      id={`c${card.consultationId}`}
                    >
                      <CardConsultation
                        key={card.consultationId}
                        card={card}
                        showCustomerButton
                        hideEditButton
                      />
                    </div>
                  );
                case 'sale':
                  return (
                    <div key={`s${card.saleId}`} id={`s${card.saleId}`}>
                      <CardSale
                        key={card.saleId}
                        card={card}
                        showCustomerButton
                        hideEditButton
                      />
                    </div>
                  );
                case 'repair':
                  return (
                    <div key={`rp${card.repairId}`} id={`rp${card.repairId}`}>
                      <CardRepair
                        key={card.repairId}
                        card={card}
                        showCustomerButton
                        hideEditButton
                      />
                    </div>
                  );
                case 'experience':
                  return (
                    <div
                      key={`ep${card.experienceId}`}
                      id={`ep${card.experienceId}`}
                    >
                      <CardExperience
                        key={card.experienceId}
                        card={card}
                        showCustomerButton
                        hideEditButton
                        scheduleMode
                      />
                    </div>
                  );
                default:
                  return null;
              }
            })}

            {/* call 카드 별도 처리 */}
            {(searchParams.tab === '6' || searchParams.tab === '0') && (
              <>
                {getCallHistoryCard?.length > 0
                  ? getCallHistoryCard?.map((card: any) => (
                      <CardCall
                        key={card.id}
                        data={card}
                        mode={'S'}
                        showCustomerButton
                      />
                    ))
                  : searchParams.tab === '6' &&
                    getCallHistoryCard?.length === 0 && (
                      <div className="card mycard norecords mt-20px">
                        <div className="card-body">
                          등록된 데이터가 없습니다.
                        </div>
                      </div>
                    )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CardSection;
