import { useMutation } from '@tanstack/react-query';
import { postV1StudentCreateExcelApi } from '../../api/student_management';
import { PostV1StudentCreateExcelApiForm } from '../../interface/student_management';

export const usePostV1StudentCreateExcel = () => {
  return useMutation({
    mutationFn: (data: PostV1StudentCreateExcelApiForm) =>
      postV1StudentCreateExcelApi(data),
  });
};
