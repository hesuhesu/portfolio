import { PropsWithChildren, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import useGoToNavigation from '../hooks/useGoToNavigation';
import { useModal } from '../hooks/useModal';
import { useRole } from '../hooks/useRole';
import { getBlockReason } from '../utils/getBlockReason';

const RequireAuth = ({ children }: PropsWithChildren) => {
  const location = useLocation();
  const { role } = useRole();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const blockReason = getBlockReason(role, location.pathname);

  const blocked = blockReason !== null;

  const openedRef = useRef(false);

  useEffect(() => {
    if (blocked && !openedRef.current) {
      openedRef.current = true;

      handleModal({
        isOpen: true,
        title: '알림',
        contents: blockReason,
        closeAction: () => {
          if (!localStorage.getItem('material_accessToken')) {
            goToNavigation('landing', {}, true);
            return;
          }
          goToNavigation('mypage', {}, true);
        },
        type: 'alert',
        depth: 9,
      });
    }
  }, [blocked, handleModal, goToNavigation]);

  if (blocked) {
    return null;
  }

  return children;
};
export default RequireAuth;
