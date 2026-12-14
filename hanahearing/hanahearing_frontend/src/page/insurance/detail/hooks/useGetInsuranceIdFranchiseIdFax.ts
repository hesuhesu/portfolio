import { useQuery } from '@tanstack/react-query';
import { getInsuranceIdFranchiseIdFaxApi } from '../../../../api/insurance/device';
import { useAtom } from 'jotai';
import { franchiseIdAtom } from '../../../../common/state';
import { useParams } from 'react-router-dom';

export interface InsuranceIdFranchiseIdFaxRes {
  sendKey: string;
  fittingOrder: number;
  status: string;
  transmittedAt: string;
}

// API 응답 타입
interface DefaultResType<T> {
  data: {
    result: T;
  };
}

// 에러 타입 (API 구조에 맞춰 수정)
interface ApiError {
  data?: {
    code?: string;
    message?: string;
  };
}

export const useGetInsuranceIdFranchiseIdFax = (
  sendKey: string,
  enabled: boolean = true,
) => {
  const [franchiseId] = useAtom(franchiseIdAtom);
  const { id: insuranceDocumentId } = useParams<{ id: string }>();

  const query = useQuery<
    InsuranceIdFranchiseIdFaxRes | InsuranceIdFranchiseIdFaxRes[],
    ApiError
  >({
    queryKey: ['getInsuranceIdFranchiseIdFax', sendKey],
    queryFn: async () => {
      const res = await getInsuranceIdFranchiseIdFaxApi(
        Number(franchiseId),
        Number(insuranceDocumentId),
        sendKey,
      );
      const result = res.data?.result;
      console.log('✅ Fax 상태 확인:', result ?? []);
      return result ?? [];
    },
    enabled: !!sendKey && enabled,
    retry: false, // 폴링으로 처리하므로 자동 재시도 비활성화
  });

  return query;
};
