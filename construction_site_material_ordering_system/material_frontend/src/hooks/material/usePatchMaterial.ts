import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchMaterialApi } from '../../api/material';
import { useModal } from '../../common/hooks/useModal';
import { PatchMaterialApiForm } from '../../interface/material';

export const usePatchMaterial = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchMaterialApiForm) => patchMaterialApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getMaterial'] });
        handleModal({
          isOpen: true,
          contents: '자재 정보가 수정되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        className: 'title_pr15',
        title: '❗️이미 등록되어 있는 품목입니다.',
        contents:
          '해당 품목으로는 수정할 수 없습니다.\n 카테고리 1, 2, 3을 확인하세요!',
        type: 'alert',
        depth: depth,
        callback: () => {},
      });

      // <BasicModalPublish
      //       modalClass='title_pr15'
      //       modalTitle='❗️이미 등록되어 있는 품목입니다.'
      //       modalText={
      //         <>
      //           해당 품목으로는 수정할 수 없습니다.
      //           <br />
      //           <span className='point modal_point'>
      //             카테고리 1, 2, 3을 확인하세요!
      //           </span>
      //         </>
      //       }
      //       showOneBtn={false}
      //       showTwoBtns
      //     />
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '자재 정보 수정 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
