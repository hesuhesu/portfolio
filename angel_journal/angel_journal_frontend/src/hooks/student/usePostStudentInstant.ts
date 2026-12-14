import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postStudentApi } from '../../api/student';
import { useModal } from '../../common/hooks/useModal';

/**
 * 즉시 반영되는 학생 등록 훅
 * 낙관적 업데이트로 UI 즉시 반영, API 호출은 백그라운드에서 처리
 */
export const usePostStudentInstant = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: async (data: any) => {
      // console.log('🚀 즉시 학생 등록 시작 - UI 먼저 업데이트');

      // API 호출은 백그라운드에서 처리
      const result = await postStudentApi(data);

      // console.log('✅ 학생 등록 API 완료');
      return result;
    },

    // 🚀 낙관적 업데이트: API 호출 전에 UI 먼저 업데이트
    onMutate: async (newStudentData: any) => {
      // console.log('🔄 낙관적 업데이트 시작 - 새 학생 UI에 즉시 추가');

      // 현재 쿼리 데이터 가져오기
      const queryKey = ['getStudent'];
      const previousData = qc.getQueryData(queryKey);

      // 즉시 UI 업데이트 (낙관적)
      qc.setQueryData(queryKey, (oldData: any) => {
        if (!oldData) return oldData;

        // 새 학생들을 기존 데이터에 추가
        const newStudents = newStudentData.list.map((student: any) => ({
          ...student,
          oid: Date.now() + Math.random(), // 임시 ID (실제 API 응답에서 교체됨)
          registDt: new Date().toISOString(),
          updateDt: new Date().toISOString(),
        }));

        // console.log('✅ 새 학생 UI 즉시 추가 완료');
        return [...newStudents, ...oldData];
      });

      return { previousData };
    },

    onSuccess: (res, variables, context) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // console.log('✅ 백그라운드 API 호출 성공 - 실제 데이터로 교체');

        // 성공 시 실제 서버 데이터로 교체
        if (res?.data?.result) {
          qc.setQueryData(['getStudent'], (oldData: any) => {
            if (!oldData) return oldData;

            // 임시 ID를 실제 서버 ID로 교체
            return oldData.map((student: any) => {
              const serverStudent = res.data.result.find(
                (s: any) =>
                  s.name === student.name && s.grade === student.grade,
              );
              return serverStudent || student;
            });
          });
        }
        return;
      }

      // 실패 시 롤백
      if (context?.previousData) {
        qc.setQueryData(['getStudent'], context.previousData);
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '학생 정보 생성에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },

    onError: (err: any, variables, context) => {
      console.error('❌ API 호출 실패 - UI 롤백');

      // 실패 시 이전 데이터로 롤백
      if (context?.previousData) {
        qc.setQueryData(['getStudent'], context.previousData);
      }

      handleModal({
        isOpen: true,
        contents: '학생 정보 생성에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
