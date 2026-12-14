import { useQueries } from '@tanstack/react-query';
import { getV1StudentStudentPhotoViewApi } from '../../api/student_management';
import { PostV1PromTargetStudentListFormItemNew } from '../../interface/stamp_advancement_management';

export const useStudentPhotos = (data: PostV1PromTargetStudentListFormItemNew[]) => {
  return useQueries({
    queries: (data ?? [])
      .filter((s) => !!s.GYM_USER_IMG)
      .map((s) => ({
        queryKey: ['studentPhoto2', s],
        queryFn: async () => {
          // console.log('📸 요청 중:', {
          //   gym_id: s.GYM_ID,
          //   student_id: s.STUDENT_ID,
          //   gym_user_img: s.GYM_USER_IMG,
          // });
          try {
            const res = await getV1StudentStudentPhotoViewApi(
              s.GYM_ID,
              s.STUDENT_ID,
              s.GYM_USER_IMG!,
            );
            // console.log('✅ 응답 결과:', res);

            if (!(res instanceof Blob) || res.size === 0) {
              console.error(`❌ Invalid or empty image blob for student ${s.STUDENT_ID}`);
              throw new Error(`Invalid or empty image blob for student ${s.STUDENT_ID}`);
            }

            // console.log('📸 이미지 요청 성공:', {
            //   gym_id: s.GYM_ID,
            //   student_id: s.STUDENT_ID,
            //   gym_user_img: s.GYM_USER_IMG,
            // });
            return {
              studentId: s.STUDENT_ID,
              blob: res,
            };
          } catch (e) {
            console.error('❌ 이미지 요청 실패:', e);
            throw e;
          }
        },
        meta: { STUDENT_ID: s.STUDENT_ID },
      })),
  });
};
