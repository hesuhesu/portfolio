import { useEffect, useRef, useState } from 'react';
import Filter from './features/Filter';
import CardReserve from './features/cards/CardReserve';
import CardConsultation from './features/cards/CardConsultation';
import useGetCustomerMiddleCard from './hooks/useGetCustomerMiddleCard';
import { useLocation, useParams, useSearchParams } from 'react-router-dom';
import { FormProvider, useForm } from 'react-hook-form';
import { CustomerDetailCommonDataType } from '../interface';
import { useCustomerDetailCommonData } from '../features/CustomerDetailCommonDataProvider';
import {
  CustomerMiddleConsultationType,
  CustomerMiddleReserveType,
  defaultCustomerMiddleConsultation,
  defaultCustomerMiddleReserve,
  defaultInquiry,
  InquiryType,
} from './interface';
import CardSale from './features/cards/CardSale';
import CardExperience from './features/cards/CardExperience';
import { defaultSale, SaleType } from '../../../sales/interface';
import useConsultation from './hooks/funtions/useConsultation';
import useSale from './hooks/funtions/useSale';
import useReserve from './hooks/funtions/useReserve';
import { defaultRepair, RepairType } from '../../../repair/interface';
import useRepair from './hooks/funtions/useRepair';
import {
  defaultExperience,
  ExperienceType,
} from '../../../experience/interface';
import useExperience from './hooks/funtions/useExperience';
import useInquiry from './hooks/funtions/useInquiry';
import {
  resolveMiddleCardAnchor,
  scrollMiddleCardIntoView,
} from '../../../customer/detail/middle/utils/scrollMiddleCardIntoView';
import { GetCustomerCustomerIdForm as DefaultGetCustomerCustomerIdForm } from '../left/default/interface';
import { GetCustomerCustomerIdForm as ModifyGetCustomerCustomerIdForm } from '../left/modify/interface';
import { DefaultResType } from '../../../../common/types/response';
import CardCall from './features/cards/CardCall';
import Reserve from './features/Reserve';
import Consultation from './features/Consultation';
import Sale from './features/Sale';
import Experience from './features/Experience';
import Buttons from './features/Buttons';

type CompatibleGetCustomerCustomerIdForm = DefaultGetCustomerCustomerIdForm &
  Partial<ModifyGetCustomerCustomerIdForm>;

export default function DetailMiddle({
  getCustomerCustomerId,
}: {
  getCustomerCustomerId: any;
}) {
  const { state } = useLocation();
  const { id: customerId } = useParams();

  const [urlSearchParams] = useSearchParams();
  const tab = urlSearchParams.get('tab') ?? '0';
  const btn = urlSearchParams.get('btn') ?? '0';
  const search = urlSearchParams.get('search') ?? '0';
  const keyword = urlSearchParams.get('keyword') ?? '';
  const {
    commonData,
    setCommonData,
    commonDataNavigation,
    defaultNavigateUrl,
  } = useCustomerDetailCommonData();

  // 카드 목록 조회 파라미터
  const commonDataForm = useForm<CustomerDetailCommonDataType>({
    defaultValues: commonData,
  });

  const franchiseCatId =
    typeof getCustomerCustomerId?.customerInfo?.franchiseCatId === 'string'
      ? getCustomerCustomerId?.customerInfo?.franchiseCatId
          .trim()
          .replaceAll('-', '')
      : '';

  const franchiseBizno =
    typeof getCustomerCustomerId?.customerInfo?.registrationNumber === 'string'
      ? getCustomerCustomerId?.customerInfo?.registrationNumber
          .trim()
          .replaceAll('-', '')
      : '';

  const getScrollContainer = (): HTMLElement => {
    return (
      document.querySelector<HTMLElement>('.content_wrapper') ||
      document.documentElement
    );
  };

  // 등록/수정 열릴 때 스크롤 앵커(데스크톱 DetailMiddle과 동일 패턴)
  const middleEditScrollAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 카드 목록 조회 파라미터에 btn 세팅
    if (btn) {
      commonDataForm.setValue('btn', btn);
    }

    // btn(상단 탭 버튼) = 0일 때, 즉 등록/수정 폼 닫히면 등록/수정 데이터 초기화
    if (btn === '0') {
      consultationEditDataForm.reset(defaultCustomerMiddleConsultation);
      saleEditDataForm.reset(defaultSale);
      reserveEditDataForm.reset(defaultCustomerMiddleReserve);
      repairEditDataForm.reset(defaultRepair);
      ExperienceEditDataForm.reset(defaultExperience);
      InquiryEditDataForm.reset(defaultInquiry);
    }
    // 그 외 등록/수정 폼 열리면 탭·폼 구역이 보이도록 스크롤
    else {
      const anchor = middleEditScrollAnchorRef.current;
      if (anchor) {
        anchor.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
          inline: 'nearest',
        });
      } else {
        const container = getScrollContainer();
        container.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [btn]);

  // 카드 목록 조회 파라미터에 tab 세팅
  useEffect(() => {
    if (tab) {
      commonDataForm.setValue('tab', Number(tab));
    }
  }, [tab]);

  // 카드 목록 조회 파라미터에 keyword 세팅
  useEffect(() => {
    if (keyword) {
      commonDataForm.setValue('keyword', decodeURI(keyword));
    }
  }, [keyword]);

  // btn(상단 탭 버튼) handler
  const onClickBtn = (i: string) => {
    commonDataNavigation(
      `${defaultNavigateUrl}/${customerId}`,
      { ...commonData, btn: i },
      true,
    );
  };

  // 카드 목록 데이터
  // customerId는 hook 내부에서 세팅
  const { data: cardListApiData } = useGetCustomerMiddleCard(commonData);
  const cardList = cardListApiData ?? [];

  // 다른 페이지(SMS 이동 등)에서 ?rs/?c/... 로 진입 시 해당 카드로 스크롤
  useEffect(() => {
    if (cardList.length === 0) {
      return;
    }
    const anchor = resolveMiddleCardAnchor(urlSearchParams);
    if (!anchor) {
      return;
    }

    const cancel = scrollMiddleCardIntoView(anchor.elementId, {
      onScrolled: () => {
        const newObj = Object.fromEntries(
          Object.entries(commonData).filter(([k]) => k !== anchor.key),
        );
        commonDataNavigation(
          `${defaultNavigateUrl}/${customerId}`,
          newObj,
          true,
        );
      },
    });
    return cancel;
  }, [urlSearchParams, cardList]);

  // 상담 등록/수정 데이터
  const consultationEditDataForm = useForm<CustomerMiddleConsultationType>({
    defaultValues: {
      ...defaultCustomerMiddleConsultation,
    },
  });

  // useEffect(() => {
  //   if (!getCustomerCustomerId) return;
  //   consultationEditDataForm.setValue(
  //     'title',
  //     dayjs().format('YYYY-MM-DD') +
  //       '_' +
  //       getCustomerCustomerId.customerInfo?.name +
  //       '_상담',
  //   );
  // }, [getCustomerCustomerId]);

  // 상담 callback hook
  const {
    btnConsultationModify,
    btnConsultationSave,
    btnConsultationDelete,
    btnConsultationCancel,
  } = useConsultation(consultationEditDataForm, onClickBtn);

  // 판매 등록/수정 데이터
  const saleEditDataForm = useForm<SaleType>({
    defaultValues: defaultSale,
  });
  // 판매 callback hook
  const { btnSaleModify, btnSaleSave, btnSaleCancel } = useSale(
    saleEditDataForm,
    onClickBtn,
  );

  // 예약 등록/수정 데이터
  const reserveEditDataForm = useForm<CustomerMiddleReserveType>({
    defaultValues: defaultCustomerMiddleReserve,
  });
  // 예약 callback hook
  const {
    btnReserveModify,
    btnReserveSave,
    btnReserveCancel,
    btnReserveReSave,
  } = useReserve(reserveEditDataForm, onClickBtn);

  // 수리 등록/수정 데이터
  const repairEditDataForm = useForm<RepairType>({
    defaultValues: defaultRepair,
  });
  const { btnRepairModify, btnRepairSave, btnRepairCancel } = useRepair(
    repairEditDataForm,
    onClickBtn,
  );

  // T 등록/수정 데이터
  const ExperienceEditDataForm = useForm<ExperienceType>({
    defaultValues: defaultExperience,
  });
  // T callback hook
  const {
    btnExperienceModify,
    btnExperienceSave,
    btnExperienceCancel,
    btnExperienceDelete,
    btnExperienceRetrieve,
    btnExperienceRetrieveCancel,
  } = useExperience(ExperienceEditDataForm, onClickBtn);

  const [inquiryData, setInquiryData] = useState<DefaultResType['data'] | null>(
    null,
  );
  // AI 상담 등록 데이터
  const InquiryEditDataForm = useForm<InquiryType>({
    defaultValues: defaultInquiry,
  });
  // AI callback hook
  const { btnInquirySave } = useInquiry(
    InquiryEditDataForm,
    onClickBtn,
    setInquiryData,
  );

  return (
    <>
      <div ref={middleEditScrollAnchorRef} aria-hidden />
      <Buttons onClickBtn={(i) => onClickBtn(i)} />

      <FormProvider {...commonDataForm}>
        <Filter />
      </FormProvider>

      {/* 예약 */}
      {btn === '1' && (
        <FormProvider {...reserveEditDataForm}>
          <Reserve btnSave={btnReserveSave} btnCancel={btnReserveCancel} />
        </FormProvider>
      )}

      {/* 상담 */}
      {btn === '2' && (
        <FormProvider {...consultationEditDataForm}>
          <Consultation
            btnSave={btnConsultationSave}
            btnCancel={btnConsultationCancel}
          />
        </FormProvider>
      )}

      {/* 판매 */}
      {btn === '3' && (
        <FormProvider {...saleEditDataForm}>
          <Sale btnSave={btnSaleSave} btnCancel={btnSaleCancel} />
        </FormProvider>
      )}

      {/* 수리 */}
      {/* {btn === '4' && (
        <FormProvider {...repairEditDataForm}>
          <Repair btnSave={btnRepairSave} btnCancel={btnRepairCancel} />
        </FormProvider>
      )} */}

      {/* T — 체험카드 등록/수정 (차액 결제·판매 탭 포함 CardExperience와 동일 흐름) */}
      {btn === '5' && (
        <FormProvider {...ExperienceEditDataForm}>
          <Experience
            btnSave={btnExperienceSave}
            btnCancel={btnExperienceCancel}
          />
        </FormProvider>
      )}

      {/* AI 상담 */}
      {/* {btn === '6' && (
        <FormProvider {...InquiryEditDataForm}>
          <Inquiry
            btnSave={btnInquirySave}
            getCustomerCustomerIdcustomerInfo={
              getCustomerCustomerId?.customerInfo
            }
            inquiryData={inquiryData}
          />
        </FormProvider>
      )} */}

      <div style={{ maxHeight: 1000, overflowY: 'auto' }}>
        {cardList.length === 0 ? (
          <div className="card mycard norecords mt-20px">
            <div className="card-body">등록된 데이터가 없습니다.</div>
          </div>
        ) : (
          cardList.map((card: any) => {
            // 예약 카드
            if (card.dataType === 'reserve') {
              return (
                <div key={`rs${card.reserveId}`} id={`rs${card.reserveId}`}>
                  <CardReserve
                    card={card}
                    btnModify={btnReserveModify}
                    btnSave={btnReserveReSave}
                  />
                </div>
              );
            }

            // 상담 카드
            if (card.dataType === 'consultation') {
              return (
                <div
                  key={`c${card.consultationId}`}
                  id={`c${card.consultationId}`}
                >
                  <CardConsultation
                    card={card}
                    btnModify={btnConsultationModify}
                    btnDelete={btnConsultationDelete}
                  />
                </div>
              );
            }

            // 판매 카드
            if (card.dataType === 'sale') {
              return (
                <div key={`s${card.saleId}`} id={`s${card.saleId}`}>
                  <CardSale
                    card={card}
                    btnModify={btnSaleModify}
                    franchiseCatId={franchiseCatId}
                    franchiseBizno={franchiseBizno}
                  />
                </div>
              );
            }

            // // 수리 카드
            // if (card.dataType === 'repair') {
            //   return (
            //     <div key={`rp${card.repairId}`} id={`rp${card.repairId}`}>
            //       <CardRepair card={card} btnModify={btnRepairModify} />
            //     </div>
            //   );
            // }

            // T(체험) 카드 — PC에서 만든 카드도 동일 API로 내려오며, 판매 탭에서 잔액 결제 가능
            if (card.dataType === 'experience') {
              return (
                <div
                  key={`ep${card.experienceId}`}
                  id={`ep${card.experienceId}`}
                >
                  <CardExperience
                    card={card}
                    btnModify={btnExperienceModify}
                    btnDelete={btnExperienceDelete}
                    btnRetrieve={btnExperienceRetrieve}
                    btnRetrieveCancel={btnExperienceRetrieveCancel}
                  />
                </div>
              );
            }

            // 전화 카드(통합)
            if (card.callHistoryId) {
              return (
                <CardCall key={card.callHistoryId} data={card} mode={'C'} />
              );
              // if (card.callStatus === 'RECEIVE_MISS') {
              //   return <CardCallAbsent data={card} />;
              // }

              // if (card.callStatus === 'RECEIVE_END') {
              //   return <CardCallComplete />;
              // }

              // if (card.callStatus === 'RECEIVE_ING') {
              //   <div className="d-flex gap-20px mt-20px">
              //     <CardCalling />
              //     <CardCalling />
              //   </div>;
              // }
              // return <CardCalling />;
            }
          })
        )}
      </div>
    </>
  );
}
