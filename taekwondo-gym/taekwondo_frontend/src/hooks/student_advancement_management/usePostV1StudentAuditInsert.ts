import { useMutation } from '@tanstack/react-query';
import { PostV1StudentAuditInsertApiForm } from '../../interface/student_audit_management';
import { postV1StudentAuditInsertApi } from '../../api/student_audit_management';

// Get 요청 시 사용 X, 데이터 조회 목적이 아닌 수정, 삭제 등 데이터 조작용 로직
export const usePostV1StudentAuditInsert = () => {
  return useMutation({
    mutationFn: (data: PostV1StudentAuditInsertApiForm) => postV1StudentAuditInsertApi(data),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
      }
    },
    onError: () => {},
  });
};
