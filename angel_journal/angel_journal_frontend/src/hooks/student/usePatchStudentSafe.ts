import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchStudentApi } from '../../api/student';
import { useModal } from '../../common/hooks/useModal';

/**
 * 안전한 학생 수정 훅 (브라우저 멈춤 방지)
 */
export const usePatchStudentSafe = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: async (data: any[]) => {
      // console.log('🚀 안전한 학생 수정 시작');

      // 데이터 검증
      if (!data || !Array.isArray(data) || data.length === 0) {
        throw new Error('Invalid data provided');
      }

      const result = await patchStudentApi(data);
      // console.log('✅ 학생 수정 API 완료');
      return result;
    },

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // console.log('✅ 학생 수정 성공 - 쿼리 무효화 없이 완료');
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '학생 정보 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },

    onError: (err: any) => {
      console.error('❌ 학생 수정 실패:', err);
      handleModal({
        isOpen: true,
        contents: '학생 정보 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
