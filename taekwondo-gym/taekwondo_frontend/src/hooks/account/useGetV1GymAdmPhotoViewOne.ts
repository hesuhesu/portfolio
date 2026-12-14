import { useQuery } from '@tanstack/react-query';
import { GetV1GymAdmPhotoViewApiForm } from '../../interface/account';
import { getV1GymAdmPhotoViewApi } from '../../api/account';

// POST 요청에도 사용은 가능. 데이터 호출 방식에 따라 유동적으로 적용
export const useGetV1GymAdmPhotoViewOne = (data: GetV1GymAdmPhotoViewApiForm) => {
  return useQuery({
    queryKey: ['getV1GymAdmPhotoViewOne', data],
    queryFn: () => getV1GymAdmPhotoViewApi(data),
    enabled: !!data?.gym_adm_id && !!data?.gym_id && !!data?.gym_adm_img,
  });
};
