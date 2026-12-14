import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchCustomerTermsOptionalApi } from '../../../../../../api/customer';
import { useModal } from '../../../../../../common/hooks/useModal';

export type SavedOptionalAgrees = {
  optional1Agree: 'Y' | 'N';
  optional2Agree: 'Y' | 'N';
};

/** 선택동의(optional1/2)만 수정 */
export const usePatchCustomerTermsOptional = (
  modalDepth = 1,
  onSaved?: (saved: SavedOptionalAgrees) => void | Promise<void>,
) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  return useMutation({
    mutationFn: ({
      customerId,
      optional1Agree,
      optional2Agree,
    }: {
      customerId: number;
      optional1Agree: 'Y' | 'N';
      optional2Agree: 'Y' | 'N';
    }) =>
      patchCustomerTermsOptionalApi(customerId, {
        optional1Agree,
        optional2Agree,
      }),
    onSuccess: async (res, variables) => {
      if (String(res?.data?.code) === '0000') {
        await qc.invalidateQueries({
          queryKey: ['getCustomerCustomerId'],
        });
        resetModal(modalDepth);
        const saved: SavedOptionalAgrees = {
          optional1Agree: variables.optional1Agree,
          optional2Agree: variables.optional2Agree,
        };
        if (onSaved) {
          await onSaved(saved);
          return;
        }
        handleModal({
          isOpen: true,
          title: '선택동의 수정',
          contents: '선택동의가 저장되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '선택동의 수정',
        contents: res?.data?.message ?? '선택동의 수정에 실패했습니다.',
        type: 'error',
        depth: modalDepth + 1,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '선택동의 수정',
        contents: '선택동의 수정에 실패했습니다.',
        type: 'error',
        depth: modalDepth + 1,
      });
    },
  });
};
