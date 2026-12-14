import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchStudentApi } from '../../api/student';
import { useModal } from '../../common/hooks/useModal';

/**
 * 즉시 반영되는 학생 수정 훅
 * 낙관적 업데이트로 UI 즉시 반영, API 호출은 백그라운드에서 처리
 */
export const usePatchStudentInstant = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: async (data: any[]) => {
      // console.log('🚀 즉시 학생 수정 시작 - UI 먼저 업데이트');

      // API 호출은 백그라운드에서 처리
      const result = await patchStudentApi(data);

      // console.log('✅ 학생 수정 API 완료');
      return result;
    },

    // 🚀 낙관적 업데이트: API 호출 전에 UI 먼저 업데이트
    onMutate: async (updatedStudents: any[]) => {
      // console.log('🔄 낙관적 업데이트 시작 - UI 즉시 반영');

      // 현재 쿼리 데이터 가져오기
      const queryKey = ['getStudent'];
      const previousData = qc.getQueryData(queryKey);

      // 즉시 UI 업데이트 (낙관적)
      qc.setQueryData(queryKey, (oldData: any) => {
        if (!oldData) return oldData;

        // 수정된 학생들의 정보로 업데이트
        const updatedData = oldData.map((student: any) => {
          const updated = updatedStudents.find(
            (u) => u.studentOid === student.oid,
          );
          if (updated) {
            return {
              ...student,
              grade: updated.grade,
              className: updated.className,
              stdNo: updated.stdNo,
              name: updated.name,
              gender: updated.gender,
              specialYn: updated.specialYn,
              tocareYn: updated.tocareYn,
              healthMemo: updated.healthMemo,
              caution: updated.caution,
              stdidfyNo: updated.stdidfyNo,
            };
          }
          return student;
        });

        // console.log('✅ UI 즉시 업데이트 완료');
        return updatedData;
      });

      return { previousData };
    },

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // console.log('✅ 백그라운드 API 호출 성공 - UI는 이미 업데이트됨');
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '학생 정보 수정에 실패했습니다.',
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
        contents: '학생 정보 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
