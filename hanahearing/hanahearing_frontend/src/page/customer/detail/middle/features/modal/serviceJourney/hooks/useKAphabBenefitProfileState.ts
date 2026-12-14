import { useEffect, useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import {
  BENEFIT_PROFILE_SURVEY_STALE_MS,
  benefitProfileQueryKey,
  fetchBenefitProfileSurveyResult,
} from '../../../../../../../../api/customer/kAphabBenefitProfile';
import { getCustomerCustomerIdApi } from '../../../../../../../../api/customer';
import usePutCustomerKAphabBenefitProfile from '../../../../hooks/serviceJourney/usePutCustomerKAphabBenefitProfile';
import {
  extractCustomerInfo,
  toKoreanDate,
  toKoreanGender,
} from '../view/kaphabFormAViewModel';
import {
  benefitProfileToAnswerMap,
  benefitProfileToSubmitPayloadStep11,
  benefitProfileToSubmitPayloadStep8,
  isBenefitProfileWComplete,
  isBenefitProfileWoComplete,
  type BenefitProfileAnswerMap,
  type BenefitProfileFieldKey,
} from '../view/kAphabBenefitProfileViewModel';
import {
  emptyEarlyConsultForm,
  isEarlyConsultFormComplete,
  mergeEarlyConsultFromApi,
  type EarlyConsultStringMap,
} from '../view/earlyConsultBenefitViewModel';

export type KAphabBenefitProfileModalMode = 'step8' | 'step11';

type UseKAphabBenefitProfileStateReturn = {
  mode: KAphabBenefitProfileModalMode;
  isLoading: boolean;
  isLoadError: boolean;
  loadErrorMessage: string;
  isPending: boolean;
  answers: BenefitProfileAnswerMap;
  early: EarlyConsultStringMap;
  canSubmit: boolean;
  infoName: string;
  infoGender: string;
  infoBirth: string;
  infoDate: string;
  setAnswer: (field: BenefitProfileFieldKey, value: string) => void;
  setEarlyField: (key: string, value: string) => void;
  submit: (onSuccess: () => void) => void;
};

// 스텝8(초기상담+Wo)·스텝11(W만) K-APHAB 청각편익 조회·저장
export default function useKAphabBenefitProfileState(
  customerId: number,
  mode: KAphabBenefitProfileModalMode = 'step8',
): UseKAphabBenefitProfileStateReturn {
  const queryClient = useQueryClient();
  const idNumber = Number(customerId ?? 0);
  const { mutate: putForm, isPending } =
    usePutCustomerKAphabBenefitProfile(idNumber);

  const {
    data: formRes,
    isLoading,
    isError: isLoadError,
    error: loadError,
  } = useQuery({
    queryKey: benefitProfileQueryKey(idNumber),
    queryFn: () => fetchBenefitProfileSurveyResult(idNumber),
    enabled: idNumber > 0,
    staleTime: BENEFIT_PROFILE_SURVEY_STALE_MS,
    retry: false,
  });

  // 고객 상세(useGetCustomerCustomerId)와 동일 queryFn/select로 캐시 원본 형태를 맞춘다.
  const { data: customerDetailRaw } = useQuery({
    queryKey: ['getCustomerCustomerId', idNumber],
    queryFn: () => getCustomerCustomerIdApi(idNumber),
    enabled: idNumber > 0,
    select: (data) => data?.data?.result ?? [],
  });

  const [answers, setAnswers] = useState<BenefitProfileAnswerMap>(() =>
    benefitProfileToAnswerMap(undefined),
  );
  const [early, setEarly] = useState<EarlyConsultStringMap>(() =>
    emptyEarlyConsultForm(),
  );

  useEffect(() => {
    if (formRes === undefined) {
      return;
    }
    setAnswers(benefitProfileToAnswerMap(formRes));
    setEarly(mergeEarlyConsultFromApi(formRes.earlyConsult ?? undefined));
  }, [formRes]);

  const customerInfo = useMemo(() => {
    return (
      extractCustomerInfo(customerDetailRaw) ??
      extractCustomerInfo(
        queryClient.getQueryData(['getCustomerCustomerId', idNumber]),
      ) ??
      extractCustomerInfo(queryClient.getQueryData(['getCustomerCustomerId']))
    );
  }, [customerDetailRaw, queryClient, idNumber]);

  const infoName = customerInfo?.name?.trim() || '';
  const infoGender = toKoreanGender(customerInfo?.gender);
  const infoBirth = toKoreanDate(customerInfo?.birth);
  const infoDate =
    toKoreanDate(formRes?.recordDate) || dayjs().format('YYYY년 MM월 DD일');

  const canSubmit =
    mode === 'step11'
      ? isBenefitProfileWComplete(answers)
      : isEarlyConsultFormComplete(early) &&
        isBenefitProfileWoComplete(answers);

  const loadErrorMessage =
    loadError instanceof Error
      ? loadError.message
      : '데이터를 불러오지 못했습니다.';

  return {
    mode,
    isLoading,
    isLoadError,
    loadErrorMessage,
    isPending,
    answers,
    early,
    canSubmit,
    infoName,
    infoGender,
    infoBirth,
    infoDate,
    setAnswer: (field, value) => {
      setAnswers((prev) => ({ ...prev, [field]: value }));
    },
    setEarlyField: (key, value) => {
      setEarly((prev) => ({ ...prev, [key]: value }));
    },
    submit: (onSuccess) => {
      const payload =
        mode === 'step11'
          ? benefitProfileToSubmitPayloadStep11(answers)
          : benefitProfileToSubmitPayloadStep8(answers, early);
      putForm(payload, { onSuccess });
    },
  };
}
