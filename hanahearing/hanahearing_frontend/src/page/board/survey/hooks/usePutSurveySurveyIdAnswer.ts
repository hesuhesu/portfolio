import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { putSurveySurveyIdAnswerApi } from '../../../../api/board/survey';
import {
  surveyAnswerPathWithPrompt,
  surveyManagementOpenPickPath,
} from '../../../../common/component/survey/surveyPromptQuery';
import { PutSurveySurveyIdAnswerApiForm } from '../interface';
import { fetchSurveyPendingPromptList } from '../../../../common/hooks/survey/useGetSurveyPendingPrompt';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo } from '../../../../common/state';

export const usePutSurveySurveyIdAnswer = () => {
  const queryClient = useQueryClient();
  const jwt = useAtomValue(jwtInfo);
  const userId = jwt?.userId != null ? Number(jwt.userId) : 0;
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: ({
      surveyId,
      data,
    }: {
      surveyId: number;
      data: PutSurveySurveyIdAnswerApiForm[];
      /** 필수 설문 모달(쿼리 fromSurveyPrompt=1)에서만 true — 남은 설문은 목록에서 선택 모달 */
      chainNextPendingAfterSubmit?: boolean;
    }) => putSurveySurveyIdAnswerApi(surveyId, data),
    onSuccess: async (res, variable) => {
      if (String(res?.data?.code) === '0000') {
        const submittedId = variable?.surveyId;
        const chain = variable?.chainNextPendingAfterSubmit === true;

        if (chain && userId > 0 && submittedId != null) {
          await queryClient.invalidateQueries({
            queryKey: ['surveyPendingPrompt', userId],
          });
          try {
            const pending = await queryClient.fetchQuery({
              queryKey: ['surveyPendingPrompt', userId],
              queryFn: () => fetchSurveyPendingPromptList(userId),
            });
            if (pending.length > 0) {
              goToNavigation(surveyManagementOpenPickPath(), {}, true);
              return;
            }
            goToNavigation(surveyAnswerPathWithPrompt(submittedId), {}, true);
            return;
          } catch {
            // 재조회 실패 시 답변 화면(모달 플로우 플래그 없음)
          }
        }

        goToNavigation(`board/survey/answer/${submittedId}`, {}, true);
        return;
      }
      handleModal({
        isOpen: true,
        title: '설문 제출',
        contents: res?.data?.message ?? '설문 제출에 실패하였습니다.',
        type: 'error',
      });
    },
    onError: () => {},
  });
};
