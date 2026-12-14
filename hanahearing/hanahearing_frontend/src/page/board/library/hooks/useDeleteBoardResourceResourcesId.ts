import { useMutation } from '@tanstack/react-query';
import { deleteBoardResourceResourcesIdApi } from '../../../../api/board/library';
import { useModal } from '../../../../common/hooks/useModal';

export const useDeleteBoardResourceResourcesId = () => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (resourcesId: number) =>
      deleteBoardResourceResourcesIdApi(resourcesId),
  });
};
