import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostV1StudentAuditUpdateApiForm } from '../../interface/student_audit_management';
import { postV1StudentAuditUpdateApi } from '../../api/student_audit_management';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { useTranslation } from 'react-i18next';

// Get 요청 시 사용 X, 데이터 조회 목적이 아닌 수정, 삭제 등 데이터 조작용 로직
export const usePostV1StudentAuditUpdate = () => {
  const { t } = useTranslation();
  const showToast = useSetAtom(showToastAtom);
  const qc = useQueryClient();
  const handleErrorCode = useHandleErrorCode();
  return useMutation({
    mutationFn: (data: PostV1StudentAuditUpdateApiForm) => postV1StudentAuditUpdateApi(data),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
        qc.invalidateQueries({
          queryKey: ['postV1StudentResultSelectSave'],
        });
        showToast({
          string: t('traineeFailProcessSuccess'),
          type: 0,
        });
        return;
      }
      handleErrorCode({code: res?.data?.code, string: String(res?.data?.message)});
    },
    onError: () => {},
  });
};
