import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchStudentApi } from '../../api/student';
import { useModal } from '../../common/hooks/useModal';
import { PatchStudentApiForm } from '../../interface/student';

/**
 * 최적화된 학생 수정 훅
 * 배치 크기를 제한하여 성능 향상
 */
export const usePatchStudentOptimized = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  // 배치 처리 함수
  const processBatch = async (batch: any[]) => {
    // console.log(`🔄 Processing batch of ${batch.length} students`);
    const startTime = Date.now();

    const result = await patchStudentApi(batch);

    const endTime = Date.now();
    // console.log(`✅ Batch completed in ${endTime - startTime}ms`);

    return result;
  };

  return useMutation({
    mutationFn: async (data: any[]) => {
      // console.log(`🚀 Starting optimized PATCH for ${data.length} students`);

      // 🔥 배치 크기 제한 (10개씩 처리)
      const BATCH_SIZE = 10;
      const batches = [];

      for (let i = 0; i < data.length; i += BATCH_SIZE) {
        batches.push(data.slice(i, i + BATCH_SIZE));
      }

      console.log(
        `📊 Split into ${batches.length} batches of max ${BATCH_SIZE} items`,
      );

      // 순차 처리 (동시 처리하면 DB 부하)
      const results = [];
      for (let i = 0; i < batches.length; i++) {
        const batch = batches[i];
        // console.log(`🔄 Processing batch ${i + 1}/${batches.length}`);

        try {
          const result = await processBatch(batch);
          results.push(result);

          // 배치 간 짧은 지연 (DB 부하 방지)
          if (i < batches.length - 1) {
            await new Promise((resolve) => setTimeout(resolve, 100));
          }
        } catch (error) {
          console.error(`❌ Batch ${i + 1} failed:`, error);
          throw error;
        }
      }

      // console.log('✅ All batches completed successfully');
      return results[results.length - 1]; // 마지막 결과 반환
    },

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // console.log('✅ Optimized PATCH completed successfully');

        // 🚀 캐시 무효화 (필요한 경우)
        qc.invalidateQueries({ queryKey: ['getStudent'] });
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
      console.error('❌ Optimized PATCH failed:', err);
      handleModal({
        isOpen: true,
        contents: '학생 정보 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
