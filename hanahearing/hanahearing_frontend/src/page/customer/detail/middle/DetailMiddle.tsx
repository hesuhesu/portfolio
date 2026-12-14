import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Buttons from './features/Buttons';
import Filter from './features/Filter';
import Reserve from './features/Reserve';
import Consultation from './features/Consultation';
import Sale from './features/Sale';
import Repair from './features/Repair';
import Experience from './features/Experience';
import CardReserve from './features/cards/CardReserve';
import CardConsultation from './features/cards/CardConsultation';
import CardRepair from './features/cards/CardRepair';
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
import { defaultSale, SaleType } from '../../../sales/interface';
import useConsultation from './hooks/funtions/useConsultation';
import useSale from './hooks/funtions/useSale';
import useReserve from './hooks/funtions/useReserve';
import { defaultRepair, RepairType } from '../../../repair/interface';
import useRepair from './hooks/funtions/useRepair';
import CardExperience from './features/cards/CardExperience';
import {
  defaultExperience,
  ExperienceType,
} from '../../../experience/interface';
import useExperience from './hooks/funtions/useExperience';
import Inquiry from './features/Inquiry';
import Memo from './features/Memo';
import useInquiry from './hooks/funtions/useInquiry';
import { GetCustomerCustomerIdForm as DefaultGetCustomerCustomerIdForm } from '../left/default/interface';
import { GetCustomerCustomerIdForm as ModifyGetCustomerCustomerIdForm } from '../left/modify/interface';
import { DefaultResType } from '../../../../common/types/response';
import CardCall from './features/cards/CardCall';
import CardMemo from './features/cards/CardMemo';
import CardListeningRecord from './features/cards/CardListeningRecord';
import useDeleteCustomerMemo from './hooks/useDeleteCustomerMemo';
import { useModal } from '../../../../common/hooks/useModal';
import ServiceJourneyPanel from './features/serviceJourney/ServiceJourneyPanel';
import { useAtomValue, useSetAtom } from 'jotai';
import {
  consultationRecordingUiAtom,
  consultationRecordingVisibleAtom,
} from './state/consultationRecordingUiAtom';
import {
  INVENTORY_REGISTER_INTENT_STORAGE_KEY,
  type InventoryRegisterIntentPayload,
} from '../../../../common/inventory/inventoryRegisterIntent';
import {
  mapInventoryRowsToExperienceItems,
  mapInventoryRowsToSaleItems,
} from '../../../../common/inventory/mapInventoryRowsToMiddleItems';
import {
  resolveMiddleCardAnchor,
  scrollMiddleCardIntoView,
} from './utils/scrollMiddleCardIntoView';

const ListeningRecord = lazy(
  () => import('./features/listeningRecord/ListeningRecord'),
);

type CompatibleGetCustomerCustomerIdForm = DefaultGetCustomerCustomerIdForm &
  Partial<ModifyGetCustomerCustomerIdForm>;

export default function DetailMiddle({
  getCustomerCustomerId,
}: {
  getCustomerCustomerId: CompatibleGetCustomerCustomerIdForm;
}) {
  const { handleModal } = useModal();
  const { state } = useLocation();
  const { id: customerId } = useParams();

  const [urlSearchParams] = useSearchParams();
  const [memoEditData, setMemoEditData] = useState<any | null>(null);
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
  const consultationRecordingVisible = useAtomValue(
    consultationRecordingVisibleAtom,
  );
  const setConsultationRecordingUi = useSetAtom(consultationRecordingUiAtom);
  const keepConsultationMounted = btn === '2' || consultationRecordingVisible;
  const currentCustomerName =
    getCustomerCustomerId?.customerInfo?.name?.toString().trim() ?? '';

  // 카드 목록 조회 파라미터
  const commonDataForm = useForm<CustomerDetailCommonDataType>({
    defaultValues: commonData,
  });

  const getScrollContainer = (): HTMLElement => {
    return (
      document.querySelector<HTMLElement>('.content_wrapper') ||
      document.documentElement
    );
  };

  // 등록/수정 열릴 때 스크롤 타깃 — 여정 패널 위에 두면 top:0과 같아져 폼이 가려짐
  const middleEditScrollAnchorRef = useRef<HTMLDivElement>(null);
  const prevCustomerIdRef = useRef(customerId);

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
    if (i !== '6') {
      setMemoEditData(null);
    }
    commonDataNavigation(
      `${defaultNavigateUrl}/${customerId}`,
      { ...commonData, btn: i },
      true,
    );
  };

  const { mutate: mutateDeleteMemo } = useDeleteCustomerMemo();
  const btnMemoModify = (card: any) => {
    setMemoEditData(card);
    onClickBtn('6');
  };
  const btnMemoDelete = (card: any) => {
    handleModal({
      isOpen: true,
      type: 'warning',
      contents: '삭제하시겠습니까?',
      callback: () => {
        if (card?.memoId) {
          mutateDeleteMemo(Number(card.memoId));
        }
      },
    });
  };

  // 카드 목록 데이터
  // customerId는 hook 내부에서 세팅
  const { data: cardListApiData, isSuccess: isCardListApiDataSuccess } =
    useGetCustomerMiddleCard(commonData);
  const cardList = cardListApiData ?? [];

  // 다른 페이지(SMS 이동 등)에서 ?rs/?c/... 로 진입 시 해당 카드로 스크롤
  useEffect(() => {
    if (!isCardListApiDataSuccess || cardList.length === 0) {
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
  }, [urlSearchParams, cardList, isCardListApiDataSuccess]);

  // 상담 등록/수정 데이터
  const consultationEditDataForm = useForm<CustomerMiddleConsultationType>({
    defaultValues: {
      ...defaultCustomerMiddleConsultation,
    },
  });

  // URL 고객 전환 시 상담 폼에 남은 이전 고객 데이터 제거
  useEffect(() => {
    if (prevCustomerIdRef.current === customerId) {
      return;
    }
    prevCustomerIdRef.current = customerId;
    if (btn === '2') {
      consultationEditDataForm.reset(defaultCustomerMiddleConsultation);
    }
  }, [customerId, btn, consultationEditDataForm]);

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

  // 재고관리 모달에서 저장한 Intent — URL의 btn과 일치할 때만 1회 반영 후 제거
  useEffect(() => {
    if (!customerId) return;
    try {
      const raw = sessionStorage.getItem(INVENTORY_REGISTER_INTENT_STORAGE_KEY);
      if (!raw) return;
      const intent = JSON.parse(raw) as InventoryRegisterIntentPayload;
      if (
        !intent ||
        (intent.mode !== 'sale' && intent.mode !== 'experience') ||
        !Array.isArray(intent.items) ||
        intent.items.length === 0
      ) {
        return;
      }
      const targetBtn = intent.mode === 'sale' ? '3' : '5';
      if (btn !== targetBtn) {
        onClickBtn(targetBtn);
        return;
      }
      sessionStorage.removeItem(INVENTORY_REGISTER_INTENT_STORAGE_KEY);
      queueMicrotask(() => {
        if (intent.mode === 'sale') {
          saleEditDataForm.setValue(
            'itemDataList',
            mapInventoryRowsToSaleItems(intent.items),
          );
        } else {
          ExperienceEditDataForm.setValue(
            'itemDataList',
            mapInventoryRowsToExperienceItems(intent.items),
          );
        }
      });
    } catch {
      sessionStorage.removeItem(INVENTORY_REGISTER_INTENT_STORAGE_KEY);
    }
  }, [customerId, btn]);

  useEffect(() => {
    setConsultationRecordingUi((prev) => ({
      ...prev,
      customerName: currentCustomerName,
    }));
  }, [currentCustomerName, setConsultationRecordingUi]);

  return (
    <div className="custinq_content">
      {/* 여정UI: 전 가맹점 노출 */}
      <ServiceJourneyPanel />

      <div ref={middleEditScrollAnchorRef} aria-hidden />
      <Buttons onClickBtn={(i) => onClickBtn(i)} />

      {search === '1' && (
        <FormProvider {...commonDataForm}>
          <Filter />
        </FormProvider>
      )}

      {/* 예약 */}
      {btn === '1' && (
        <FormProvider {...reserveEditDataForm}>
          <Reserve btnSave={btnReserveSave} btnCancel={btnReserveCancel} />
        </FormProvider>
      )}

      {/* 상담 — 녹음 중(PiP)이면 다른 탭으로 이동해도 컴포넌트 유지 */}
      {keepConsultationMounted && (
        <div
          className={btn !== '2' ? 'visually-hidden' : undefined}
          aria-hidden={btn !== '2'}
        >
          <FormProvider {...consultationEditDataForm}>
            <Consultation
              btnSave={btnConsultationSave}
              btnCancel={btnConsultationCancel}
            />
          </FormProvider>
        </div>
      )}

      {/* 판매 */}
      {btn === '3' && (
        <FormProvider {...saleEditDataForm}>
          <Sale btnSave={btnSaleSave} btnCancel={btnSaleCancel} />
        </FormProvider>
      )}

      {/* 수리 */}
      {btn === '4' && (
        <FormProvider {...repairEditDataForm}>
          <Repair btnSave={btnRepairSave} btnCancel={btnRepairCancel} />
        </FormProvider>
      )}

      {/* T */}
      {btn === '5' && (
        <FormProvider {...ExperienceEditDataForm}>
          <Experience
            btnSave={btnExperienceSave}
            btnCancel={btnExperienceCancel}
          />
        </FormProvider>
      )}

      {/* 메모 (고객 비고) */}
      {btn === '6' && (
        <Memo
          remarks={getCustomerCustomerId?.customerInfo?.remarks}
          editMemo={memoEditData}
          onCancelEdit={() => onClickBtn('0')}
        />
      )}

      {/* AI 상담 — 기존 딥링크 btn=6은 btn=7로 변경됨 */}
      {btn === '7' && (
        <FormProvider {...InquiryEditDataForm}>
          <Inquiry
            btnSave={btnInquirySave}
            getCustomerCustomerIdcustomerInfo={
              getCustomerCustomerId?.customerInfo
            }
            inquiryData={inquiryData}
          />
        </FormProvider>
      )}

      {/* 청취기록 — 탭 진입 시에만 청크 로드 */}
      {btn === '8' && (
        <Suspense fallback={null}>
          <ListeningRecord />
        </Suspense>
      )}

      {btn !== '8' && cardList.length === 0 ? (
        <div className="card mycard norecords mt-20px">
          <div className="card-body">등록된 데이터가 없습니다.</div>
        </div>
      ) : btn !== '8' ? (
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
                <CardSale card={card} btnModify={btnSaleModify} />
              </div>
            );
          }

          // 수리 카드
          if (card.dataType === 'repair') {
            return (
              <div key={`rp${card.repairId}`} id={`rp${card.repairId}`}>
                <CardRepair card={card} btnModify={btnRepairModify} />
              </div>
            );
          }

          // T 카드
          if (card.dataType === 'experience') {
            return (
              <div key={`ep${card.experienceId}`} id={`ep${card.experienceId}`}>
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

          // 메모 카드
          if (card.dataType === 'memo' || card.memoId) {
            return (
              <div key={`m${card.memoId}`} id={`m${card.memoId}`}>
                <CardMemo
                  card={card}
                  btnModify={btnMemoModify}
                  btnDelete={btnMemoDelete}
                />
              </div>
            );
          }

          // 청취기록 카드
          if (card.dataType === 'listeningRecord') {
            return (
              <div key={`lr${card.emaRoundId}`} id={`lr${card.emaRoundId}`}>
                <CardListeningRecord card={card} />
              </div>
            );
          }

          // 전화 카드(통합)
          if (card.callHistoryId) {
            return <CardCall key={card.callHistoryId} data={card} mode={'C'} />;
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
      ) : null}
    </div>
  );
}
