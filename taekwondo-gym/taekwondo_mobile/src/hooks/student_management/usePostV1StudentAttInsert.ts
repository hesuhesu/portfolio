import { useMutation } from '@tanstack/react-query';
import { PostV1StudentAttInsertApiForm } from '../../interface/student_management';
import { postV1StudentAttInsertApi } from '../../api/student_management';

export const usePostV1StudentAttInsert = () => {
  return useMutation({
    mutationFn: (data: PostV1StudentAttInsertApiForm) =>
      postV1StudentAttInsertApi(data),
  });
};
