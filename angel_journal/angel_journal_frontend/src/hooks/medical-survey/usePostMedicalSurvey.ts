import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postMedicalSurveyApi } from '../../api/medical-survey';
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
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      // 네비게이션 플래그 초기화
      isNavigatedRef.current = false;
      
      return postMedicalSurveyApi(data);
    },
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        // 이미 처리된 경우 중복 실행 방지
        if (isNavigatedRef.current) return;
        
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
            // 중복 실행 방지
            if (isNavigatedRef.current) return;
            isNavigatedRef.current = true;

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
          depth: 2,
        });

        timeoutRef.current = setTimeout(() => {
          // 중복 실행 방지
          if (isNavigatedRef.current) return;
          isNavigatedRef.current = true;
          
          goToNavigation('kio/grade-select', {}, true);
        }, 10000);

        return;
      }
    },
    onError: (err: any) => {},
  });
};
