import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postMedicalSurveyApi } from '../../api/kio-api';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';
import { PostMedicalSurveyApiForm } from '../../interface/medical-survey';
import { useEffect, useRef } from 'react';

export const usePostMedicalSurvey = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  // ✅ 타이머 ref 저장
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const time = useRef<number>(10);
  const isNavigatedRef = useRef<boolean>(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return useMutation({
    mutationFn: (data: PostMedicalSurveyApiForm) => {
      // ✅ 기존 타이머 있으면 먼저 정리
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      return postMedicalSurveyApi(data);
    },
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        qc.invalidateQueries({
          queryKey: ['getMedicalSurveyWaiting'],
        });

        time.current = 10;

        handleModal({
          isOpen: true,
          title: '문진표 작성 완료',
          contents: `문진표를 작성한 순서대로 처치가 이루어지니.\n '내 이름' 이 불릴 때까지 조용히 기다려 주세요.\n\n${time.current}초 후 자동으로 닫혀요.`,
          type: 'alert',
          closeAction: () => {
            if (intervalRef.current) {
              clearInterval(intervalRef.current);
              intervalRef.current = null;
            }
            if (timeoutRef.current) {
              clearTimeout(timeoutRef.current);
              timeoutRef.current = null;
            }

            goToNavigation('kio/grade-select', {}, true);
          },
          notCloseAction: true,
          depth: 2,
        });

        // ✅ 초마다 감소
        intervalRef.current = setInterval(() => {
          if (isNavigatedRef.current) return;
          time.current -= 1;

          if (time.current <= 0) {
            clearInterval(intervalRef.current!);
            return;
          }

          handleModal({
            isOpen: true,
            title: '문진표 작성 완료',
            contents: `문진표를 작성한 순서대로 처치가 이루어지니.\n '내 이름' 이 불릴 때까지 조용히 기다려 주세요.\n\n${time.current}초 후 자동으로 닫혀요.`,
            type: 'alert',
            depth: 2,
            closeAction: () => {
              isNavigatedRef.current = true;

              if (intervalRef.current) clearInterval(intervalRef.current);
              if (timeoutRef.current) clearTimeout(timeoutRef.current);

              goToNavigation('kio/grade-select', {}, true);
            },
            notCloseAction: true,
          });
        }, 1000);

        timeoutRef.current = setTimeout(() => {
          goToNavigation('kio/grade-select', {}, true);
        }, 10000);

        return;
      }
    },
    onError: (err: any) => {},
  });
};
