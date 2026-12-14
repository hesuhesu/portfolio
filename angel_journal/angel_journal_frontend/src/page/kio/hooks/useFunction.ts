import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../common/hooks/useModal';

const useHealthCheck = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const handleHome = () => {
    handleModal({
      isOpen: true,
      title: '홈으로 이동',
      contents: '문진표 작성 중입니다.\n 홈으로 이동하시겠습니까?',
      type: 'select',
      callback: () => goToNavigation('kio/grade-select', {}, true),
    });
  };

  return { handleHome };
};

export default useHealthCheck;
