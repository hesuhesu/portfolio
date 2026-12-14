import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postBrandTemplatesCreateApi } from '../../../../../api/sms/sms';
import { useModal } from '../../../../../common/hooks/useModal';
import { PostBrandTemplatesCreateApiForm } from '../../../interface';

export const usePostBrandTemplateCreate = ({
  depth = 2,
}: { depth?: number } = {}) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  return useMutation({
    mutationFn: (data: PostBrandTemplatesCreateApiForm) =>
      postBrandTemplatesCreateApi(data),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        qc.invalidateQueries({ queryKey: ['postBrandTemplatesList'] });
        handleModal({
          isOpen: true,
          title: '브랜드 메시지 템플릿 생성',
          contents: '템플릿이 생성 되었습니다.',
          type: 'confirm',
          depth,
        });
        resetModal(depth - 1);
        return;
      }
      handleModal({
        isOpen: true,
        title: '에러',
        contents: res?.data?.message ?? '브랜드 템플릿 생성 실패',
        type: 'error',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '에러',
        contents: '브랜드 템플릿 생성 실패',
        type: 'error',
        depth,
      });
    },
  });
};
