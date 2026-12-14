import { UseFormReturn } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import { useAtomValue } from 'jotai/index';
import { franchiseIdAtom, jwtInfo } from '../../../../../../common/state';
import {
  ExperienceType,
  isCardOnlyExperienceType,
} from '../../../../../experience/interface';
import { buildExperienceFormData } from '../../../../../experience/experienceFormData';
import usePostCustomerMiddleExperience from '../usePostCustomerMiddleExperience';
import { useModal } from '../../../../../../common/hooks/useModal';
import usePutCustomerMiddleExperience from '../usePutCustomerMiddleExperience';
import useRetrieveCustomerMiddleExperience from '../useRetrieveCustomerMiddleExperience';
import useRetrieveCancelCustomerMiddleExperience from '../useRetrieveCancelCustomerMiddleExperience';
import { useQueryClient } from '@tanstack/react-query';
import ExperienceCancelInner from '../../features/modal/experience/ExperienceCancelInner';
import { CustomerDetailCommonDataProvider } from '../../../features/CustomerDetailCommonDataProvider';
import usePostServiceJourneyRestartFromStep from '../serviceJourney/usePostServiceJourneyRestartFromStep';
import type { ServiceJourneyGetRes } from '../serviceJourney/useGetServiceJourney';
import { experienceProductFingerprint } from '../../features/serviceJourney/logic/saleProductFingerprint';
import { isJourneyStep8NotStarted } from '../../features/serviceJourney/logic/isJourneyStep8NotStarted';

export default function useExperience(
  ExperienceEditDataForm: UseFormReturn<ExperienceType>,
  onClickBtn?: (i: string) => any,
  defaultNavigateUrl = 'customer/management',
) {
  const { id: customerId } = useParams();
  const franchiseId = useAtomValue(franchiseIdAtom) ?? 0;
  const jwt = useAtomValue(jwtInfo);
  const userId = jwt?.userId;
  const { handleModal } = useModal();
  const qc = useQueryClient();
  const { mutateAsync: mutateRestartFromStep8 } =
    usePostServiceJourneyRestartFromStep();

  const gcci = qc.getQueryData([
    'getCustomerCustomerId',
    Number(customerId) ?? null,
  ]);
  const getCustomerCustomerId = (gcci as any)?.data;
  const getCustomerCustomerIdPhoneNumberList =
    getCustomerCustomerId?.result?.customerPhoneNumberList;

  // T 수정 폼 표시 (hideSide 보정 — 재고 선택 시와 동일하게)
  const btnExperienceModify = (card: ExperienceType) => {
    onClickBtn?.('5');
    ExperienceEditDataForm.reset({
      ...card,
      itemDataList: card.itemDataList?.map((item) => ({
        ...item,
        hideSide: item.hideSide ?? item.side ?? '',
      })),
    });
  };

  /**
   * 체험 PUT 성공 확인을 닫은 뒤, 제품 구성이 바뀌었고 착용(8)이 시작됐으면 재시작 확인.
   * 미시작이면 헤더 초기화와 달리 에러 모달 없이 끝낸다.
   */
  const offerRestartIfNeeded = (productListChanged: boolean) => {
    if (!productListChanged) {
      return;
    }
    const cached = qc.getQueryData([
      'serviceJourney',
      Number(customerId) ?? 0,
    ]) as { data?: { result?: ServiceJourneyGetRes } } | undefined;
    const journey = cached?.data?.result?.journey ?? null;
    if (isJourneyStep8NotStarted(journey)) {
      return;
    }
    // 저장 확인(confirm) closeAction 안에서 바로 열면, CustomModal.close()의
    // resetModal(depth)이 같은 슬롯을 비워 경고가 사라진다.
    // close() finally 이후 턴에서 열어야 "저장됐습니다" 닫힌 뒤 경고가 남는다.
    setTimeout(() => {
      handleModal({
        isOpen: true,
        type: 'warning',
        contents:
          '제품 목록이 변경되었습니다. 여정 UI를 스텝 8(착용)부터 재시작하시겠습니까?',
        // 예(확인)만 재시작 API. 아니요/닫기는 close()만 타고 API 없음.
        callback: () => mutateRestartFromStep8({ fromStepNo: 8 }),
      });
    }, 0);
  };

  // 판매 등록/수정
  const { mutate: mutatePostCustomerMiddleExperience } =
    usePostCustomerMiddleExperience();
  const { mutate: mutatePutCustomerMiddleExperience } =
    usePutCustomerMiddleExperience({
      onAfterSuccessNavigate: (productListChanged) => {
        offerRestartIfNeeded(productListChanged);
      },
    });
  const btnExperienceSave = () => {
    const values = ExperienceEditDataForm.getValues();
    const isModify = !!values.basicData.experienceId;

    const isCardOnly = isCardOnlyExperienceType(
      values.basicData.experienceType,
    );

    // 재고/상품 선택 검증
    if (!values.itemDataList || values.itemDataList.length === 0) {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents: isCardOnly ? '상품을 선택해주세요.' : '재고를 선택해주세요.',
      });
      return;
    }

    const formData = buildExperienceFormData(values, {
      customerId: Number(customerId ?? 0),
      franchiseId: Number(franchiseId ?? 0),
      managerId: Number(userId ?? 0),
    });

    if (!isModify) {
      // 등록 — 신규 체험 POST는 여정 재시작 확인을 붙이지 않는다
      mutatePostCustomerMiddleExperience(formData);
    } else {
      // PUT 전 지문 비교. FormData에는 플래그를 실을 수 없어 훅 인자로 넘긴다.
      const productListChanged =
        experienceProductFingerprint(
          ExperienceEditDataForm.formState.defaultValues as ExperienceType,
        ) !== experienceProductFingerprint(values);

      const hasPhoneNumber =
        !!getCustomerCustomerIdPhoneNumberList &&
        getCustomerCustomerIdPhoneNumberList.length > 0;

      if (hasPhoneNumber) {
        const formData = buildExperienceFormData(values, {
          customerId: Number(customerId ?? 0),
          franchiseId: Number(franchiseId ?? 0),
          managerId: Number(userId ?? 0),
          isSkipSend: false,
        });

        mutatePutCustomerMiddleExperience({ formData, productListChanged });
      } else {
        const formData = buildExperienceFormData(values, {
          customerId: Number(customerId ?? 0),
          franchiseId: Number(franchiseId ?? 0),
          managerId: Number(userId ?? 0),
          isSkipSend: true,
        });

        handleModal({
          isOpen: true,
          contents:
            '등록된 연락처가 없어 예약 문자가 발송되지 않을 수 있습니다. 진행하시겠습니까?',
          type: 'warning',
          callback: () => {
            mutatePutCustomerMiddleExperience({ formData, productListChanged });
          },
        });
      }
    }
  };

  // T 취소(삭제)
  const btnExperienceDelete = (card: ExperienceType, callback?: () => void) => {
    handleModal({
      isOpen: true,
      type: '',
      title: 'T 취소',
      className: 'modal_bill',
      modalSize: 'xl',
      contents: (
        <CustomerDetailCommonDataProvider
          paramExcludeKeys={['customerId']}
          defaultNavigateUrl={defaultNavigateUrl}
        >
          <ExperienceCancelInner card={card} callback={callback} />
        </CustomerDetailCommonDataProvider>
      ),
    });
  };

  // T 회수
  const { mutate: mutateRetrieveCustomerMiddleExperience } =
    useRetrieveCustomerMiddleExperience();
  const btnExperienceRetrieve = (experienceId: number) => {
    handleModal({
      isOpen: true,
      type: 'warning',
      contents: '회수 완료하시겠습니까?',
      callback: () =>
        experienceId && mutateRetrieveCustomerMiddleExperience(experienceId),
    });
  };

  // T 회수 취소
  const { mutate: mutateRetrieveCancelCustomerMiddleExperience } =
    useRetrieveCancelCustomerMiddleExperience();
  const btnExperienceRetrieveCancel = (experienceId: number) => {
    handleModal({
      isOpen: true,
      type: 'warning',
      contents: '회수 취소하시겠습니까?',
      callback: () =>
        experienceId &&
        mutateRetrieveCancelCustomerMiddleExperience(experienceId),
    });
  };

  // 판매 등록/수정 폼 취소
  const btnExperienceCancel = () => {
    onClickBtn?.('0');
  };

  return {
    btnExperienceModify,
    btnExperienceSave,
    btnExperienceCancel,
    btnExperienceDelete,
    btnExperienceRetrieve,
    btnExperienceRetrieveCancel,
  };
}
