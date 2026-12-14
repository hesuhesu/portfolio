import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postExternalPersonApi } from '../../api/external-person';
import { useModal } from '../../common/hooks/useModal';
import { PostExternalPersonApiForm } from '../../interface/external-person';

/** 기본자료 tab-3 등록 등 — 성공 시 모달 없이 목록만 갱신 */
export const usePostExternalPersonSafe = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: (data: PostExternalPersonApiForm) => postExternalPersonApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getExternalPerson'] });
        qc.invalidateQueries({ queryKey: ['getSchoolSchoolOidAffiliation'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '외부인 정보 생성에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '외부인 정보 생성에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
