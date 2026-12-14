import { useAtomValue } from 'jotai';
import { PropsWithChildren, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import useGoToNavigation from '../hooks/useGoToNavigation';
import { useModal } from '../hooks/useModal';
import { jwtInfo } from '../state';
import { getBlockReason } from '../utils/getBlockReason';
import { toRole } from '../utils/role';

const RequireAuth = ({ children }: PropsWithChildren) => {
  const location = useLocation();
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const blockReason = getBlockReason(toRole(jwt?.role), location.pathname);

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
          goToNavigation(-1, {}, true);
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
