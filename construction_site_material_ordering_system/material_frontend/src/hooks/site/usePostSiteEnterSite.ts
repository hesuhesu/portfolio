import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import { postSiteEnterSiteApi } from '../../api/site';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';

export const usePostSiteEnterSite = ({
  depth = 9,
}: { depth?: number } = {}) => {
  const qc = useQueryClient();
  const location = useLocation();
  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: ({ job, siteId }: { job: string; siteId: number | null }) =>
      postSiteEnterSiteApi({ job: job, siteId: siteId }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getMyPage'] });
        handleModal({
          isOpen: true,
          contents: '입장 신청이 완료되었습니다.',
          type: 'alert',
          depth: depth,
          closeAction: () => {
            if (location?.pathname?.includes('login')) {
              goToNavigation('mypage', {}, true);
              return;
            }
            resetModal(5);
            resetModal(4);
            resetModal(3);
            resetModal(2);
            resetModal(1);
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '입장 신청에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '입장 신청에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
