import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postStudentApi } from '../../api/student';
import { useModal } from '../../common/hooks/useModal';

/**
 * 안전한 학생 등록 훅 (브라우저 멈춤 방지)
 */
export const usePostStudentSafe = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: async (data: any) => {
      // console.log('🚀 안전한 학생 등록 시작');

      // 데이터 검증
      if (
        !data ||
        !data.list ||
        !Array.isArray(data.list) ||
        data.list.length === 0
      ) {
        throw new Error('Invalid student data provided');
      }

      const result = await postStudentApi(data);
      // console.log('✅ 학생 등록 API 완료');
      return result;
    },

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getStudent'] });
        // console.log('✅ 학생 등록 성공 - 쿼리 무효화 없이 완료');
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '학생 정보 생성에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },

    onError: (err: any) => {
      console.error('❌ 학생 등록 실패:', err);
      handleModal({
        isOpen: true,
        contents: '학생 정보 생성에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
