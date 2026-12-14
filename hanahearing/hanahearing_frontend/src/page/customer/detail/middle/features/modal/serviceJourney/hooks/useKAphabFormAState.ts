import { useEffect, useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import {
  getCustomerKAphabFormAApi,
  type CustomerKAphabFormAResult,
} from '../../../../../../../../api/customer/kAphabFormA';
import { getCustomerCustomerIdApi } from '../../../../../../../../api/customer';
import usePutCustomerKAphabFormA from '../../../../hooks/serviceJourney/usePutCustomerKAphabFormA';
import {
  extractCustomerInfo,
  toAnswerMap,
  toKoreanDate,
  toKoreanGender,
  toSubmitPayload,
  toWearingUiValue,
  type KaphabAnswerMap,
} from '../view/kaphabFormAViewModel';

type UseKAphabFormAStateReturn = {
  isLoading: boolean;
  isPending: boolean;
  wearing: string;
  answers: KaphabAnswerMap;
  infoName: string;
  infoGender: string;
  infoBirth: string;
  infoDate: string;
  setWearing: (next: string) => void;
  setAnswer: (questionNo: number, answer: string) => void;
  submit: (onSuccess: () => void) => void;
};

// K-APHAB 조회/초기화/저장 payload 조립을 모달 렌더와 분리한다.
export default function useKAphabFormAState(
  customerId: number,
): UseKAphabFormAStateReturn {
  const queryClient = useQueryClient();
  const idNumber = Number(customerId ?? 0);
  const { mutate: putForm, isPending } = usePutCustomerKAphabFormA(idNumber);

  // 모달 진입 시 최신 Form A 데이터를 먼저 로드한다.
  const { data: formRes, isLoading } = useQuery({
    queryKey: ['kaphabFormA', idNumber],
    queryFn: async () => {
      const res = await getCustomerKAphabFormAApi(idNumber);
      return res?.data?.result as CustomerKAphabFormAResult | null | undefined;
    },
    enabled: idNumber > 0,
  });

  // 고객 상세(useGetCustomerCustomerId)와 동일 queryFn/select로 캐시 원본 형태를 맞춘다.
  const { data: customerDetailRaw } = useQuery({
    queryKey: ['getCustomerCustomerId', idNumber],
    queryFn: () => getCustomerCustomerIdApi(idNumber),
    enabled: idNumber > 0,
    select: (data) => data?.data?.result ?? [],
  });

  const [wearing, setWearing] = useState<string>('');
  const [answers, setAnswers] = useState<KaphabAnswerMap>({});

  // 서버 응답을 라디오 UI 상태로 1회 정규화한다.
  useEffect(() => {
    if (formRes === undefined) {
      return;
    }
    if (formRes == null) {
      setWearing('');
      setAnswers({});
      return;
    }
    setWearing(toWearingUiValue(formRes.hearingAidWearing));
    setAnswers(toAnswerMap(formRes));
  }, [formRes]);

  // 고객 상세 응답/캐시 형태 차이를 흡수해 성명·성별·생년월일을 최대한 채움
  const customerInfo = useMemo(() => {
    return (
      extractCustomerInfo(customerDetailRaw) ??
      extractCustomerInfo(
        queryClient.getQueryData(['getCustomerCustomerId', idNumber]),
      ) ??
      extractCustomerInfo(queryClient.getQueryData(['getCustomerCustomerId']))
    );
  }, [customerDetailRaw, queryClient, idNumber]);

  // 기존 snapshot이 없는 최초 진입 시 고객 기본정보를 fallback으로 채움
  const infoName =
    formRes?.snapshotName?.trim() || customerInfo?.name?.trim() || '';
  const infoGender = toKoreanGender(
    formRes?.snapshotGender ?? customerInfo?.gender,
  );
  const infoBirth = toKoreanDate(
    (formRes?.snapshotBirth as string | null | undefined) ??
      customerInfo?.birth,
  );
  const infoDate =
    toKoreanDate(formRes?.recordDate) || dayjs().format('YYYY년 MM월 DD일');

  return {
    isLoading,
    isPending,
    wearing,
    answers,
    infoName,
    infoGender,
    infoBirth,
    infoDate,
    setWearing,
    setAnswer: (questionNo, answer) => {
      setAnswers((prev) => ({
        ...prev,
        [questionNo]: answer,
      }));
    },
    submit: (onSuccess) => {
      // 저장 payload 조립 규칙을 viewModel 유틸로 고정한다.
      const payload = toSubmitPayload(wearing, answers);
      putForm(payload, { onSuccess });
    },
  };
}
