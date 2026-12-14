import { useQuery } from '@tanstack/react-query';
import { getV1StudentStudentPhotoViewApi } from '../../api/student_management';

export const useGetV1StudentStudentPhotoView = ({
  gym_id,
  student_id,
  gym_user_img,
}: {
  gym_id: string;
  student_id: string;
  gym_user_img: string;
}) => {
  return useQuery({
    queryKey: [
      'postV1StudentStudentPhotoView',
      gym_id,
      student_id,
      gym_user_img,
    ],
    queryFn: () =>
      getV1StudentStudentPhotoViewApi(gym_id, student_id, gym_user_img),
    enabled: !!gym_user_img && !!student_id && !!gym_id,
    // No 'select' needed since response is a Blob
  });
};
