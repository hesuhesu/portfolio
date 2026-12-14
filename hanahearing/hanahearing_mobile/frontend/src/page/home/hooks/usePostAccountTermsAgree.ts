import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postAccountTermsAgreeApi } from '@/api/auth';

/** 약관 동의 — DB 동의 이력 기록 후 계정 목록 갱신 (동의한 terms_id 전달) */
export function usePostAccountTermsAgree(onError?: (message: string) => void) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (termsIds: number[]) => postAccountTermsAgreeApi(termsIds),
    onSuccess: (res) => {
      if (res?.code === '0000') {
        queryClient.invalidateQueries({ queryKey: ['accountSummaries'] });
        return;
      }
      onError?.(res?.message ?? '약관 동의 처리에 실패했습니다.');
    },
    onError: () => {
      onError?.('약관 동의 처리에 실패했습니다.');
    },
  });
}
