import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postExternalPersonAllApi } from '../../api/external-person';
import { useModal } from '../../common/hooks/useModal';
import { PostExternalPersonApiForm } from '../../interface/external-person';

export const usePostExternalPersonAll = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostExternalPersonApiForm[]) =>
      postExternalPersonAllApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getSchoolSchoolOidAffiliation'] });
        qc.invalidateQueries({ queryKey: ['getExternalPerson'] });
        handleModal({
          isOpen: true,
          contents: `외부학생/기타외부인 정보가 생성되었습니다.`,
          type: 'alert',
          depth: 2,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ?? '외부학생/기타외부인 생성에 실패했습니다.',
        type: 'alert',
        depth: 2,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents:
          err?.response?.data?.message ??
          '외부학생/기타외부인 정보 생성에 실패했습니다.',
        type: 'alert',
        depth: 2,
      });
    },
  });
};
