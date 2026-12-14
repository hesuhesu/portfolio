import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postV1StudentCreateApi } from '../../api/student_management';
import { PostV1StudentCreateApiForm } from '../../interface/student_management';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useHandleErrorCode } from '../../common/hooks/useHandleErrorCode';
import { useTranslation } from 'react-i18next';

export const usePostV1StudentCreate = () => {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const showToast = useSetAtom(showToastAtom);
  const handleErrorCode = useHandleErrorCode();
  return useMutation({
    mutationFn: (data: PostV1StudentCreateApiForm) =>
      postV1StudentCreateApi(data),
    onSuccess: (res) => {
      if (Number(res?.data?.code) === 1000) {
        qc.invalidateQueries({
          queryKey: ['postV1StudentSelectAll'],
        });
        showToast({
          string: t('traineeRegisterSuccess'),
          type: 0,
        });
        return;
      }
      handleErrorCode({code: res?.data?.code, string: String(res?.data?.message)});
    },
    onError: () => {
      showToast({
        string: t('traineeRegisterFail'),
        type: 1,
      });
    },
  });
};
