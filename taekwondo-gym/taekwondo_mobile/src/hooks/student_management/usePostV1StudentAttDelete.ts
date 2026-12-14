import { useMutation } from '@tanstack/react-query';
import { PostV1StudentAttDeleteApiForm } from '../../interface/student_management';
import { postV1StudentAttDeleteApi } from '../../api/student_management';

export const usePostV1StudentAttDelete = () => {
  return useMutation({
    mutationFn: (data: PostV1StudentAttDeleteApiForm) =>
      postV1StudentAttDeleteApi(data),
  });
};
