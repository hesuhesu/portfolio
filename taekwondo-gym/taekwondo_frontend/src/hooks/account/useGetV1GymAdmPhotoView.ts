import { useQueries } from '@tanstack/react-query';
import { PostV1GymAdmSelectForm } from '../../interface/account';
import { getV1GymAdmPhotoViewApi } from '../../api/account';

export const useGetV1GymAdmPhotoView = (data?: PostV1GymAdmSelectForm) => {
  const info = data?.info ?? [];

  return useQueries({
    queries: info
      .filter((s) => !!s?.GYM_ADM_IMG)
      .map((s) => ({
        queryKey: ['getV1GymAdmPhotoView', s.GYM_ADM_ID, s.GYM_ADM_IMG],
        queryFn: async () => {
          try {
            const res = await getV1GymAdmPhotoViewApi({
              gym_id: s.GYM_ID,
              gym_adm_id: s.GYM_ADM_ID,
              gym_adm_img: s.GYM_ADM_IMG!,
            });
            console.log('✅ 이미지 요청 성공:', res);
            if (!(res instanceof Blob) || res.size === 0) {
              console.error(`❌ Invalid or empty image blob for gym adm ${s.GYM_ADM_IMG}`);
              throw new Error(`Invalid or empty image blob`);
            }

            return {
              gym_adm_id: s.GYM_ADM_ID,
              blob: res,
            };
          } catch (e) {
            console.error('❌ 이미지 요청 실패:', e);
            throw e;
          }
        },
        meta: { gym_adm_id: s.GYM_ADM_ID },
      })),
  });
};