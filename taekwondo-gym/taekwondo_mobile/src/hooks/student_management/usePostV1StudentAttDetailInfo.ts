import { useMutation } from '@tanstack/react-query';
import { PostV1StudentAttDetailInfoApiForm } from '../../interface/student_management';
import { postV1StudentAttDetailInfoApi } from '../../api/student_management';

export const usePostV1StudentAttDetailInfo = () => {
  return useMutation({
    mutationFn: (data: PostV1StudentAttDetailInfoApiForm) =>
      postV1StudentAttDetailInfoApi(data),
  });
};
