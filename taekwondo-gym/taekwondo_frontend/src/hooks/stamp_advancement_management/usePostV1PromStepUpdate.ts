import { useMutation } from '@tanstack/react-query';
import { PostV1PromStepUpdateApiForm } from '../../interface/stamp_advancement_management';
import { postV1PromStepUpdateApi } from '../../api/stamp_advancement_management';
import { useModal } from '../../common/hooks/useModal';
import { showToastAtom } from '../../common/state';
import { useSetAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

export const usePostV1PromStepUpdate = () => {
  const { t } = useTranslation();
  const { resetModal } = useModal();
  const showToast = useSetAtom(showToastAtom);
  return useMutation({
    mutationFn: (data: PostV1PromStepUpdateApiForm) =>
      postV1PromStepUpdateApi(data),
    onSuccess: (res) => {
      if (Number(res.data.code) === 1000) {
        showToast({
          type: 0,
          string: t('scoreCriteriaSetupSuccess'),
        });
        resetModal(1);
        return;
      } else {
        showToast({
          type: 1,
          string: `${res.data.message}`,
        });
      }
    },
    onError: (error) => {
      showToast({
        type: 1,
        string: t('scoreCriteriaSetupFail'),
      });
    },
  });
};
