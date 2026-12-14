import { useMutation } from '@tanstack/react-query';
import { PostV1StudentDeleteApiForm } from '../../interface/student_management';
import { postV1StudentDeleteApi } from '../../api/student_management';

export const usePostV1StudentDelete = () => {
  return useMutation({
    mutationFn: (data: PostV1StudentDeleteApiForm) =>
      postV1StudentDeleteApi(data),
  });
};
