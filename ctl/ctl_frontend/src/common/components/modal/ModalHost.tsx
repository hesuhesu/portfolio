import { useAtomValue } from 'jotai';
import { useEffect, useMemo, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useModal } from '../../hooks/useModal';
import { CustomModal } from './CustomModal';
import {
  modal_state_atom1,
  modal_state_atom10,
  modal_state_atom2,
  modal_state_atom3,
  modal_state_atom4,
  modal_state_atom5,
  modal_state_atom6,
  modal_state_atom7,
  modal_state_atom8,
  modal_state_atom9,
} from './state';

/**
 * 열린 depth마다 CustomModal(배경+콘텐츠)을 쌓아 렌더 — 배경이 겹치며 점점 진해짐
 */
export const ModalHost = () => {
  const location = useLocation();
  const prevPathRef = useRef(location.pathname);
  const { resetAllModals } = useModal();

  const modalState1 = useAtomValue(modal_state_atom1);
  const modalState2 = useAtomValue(modal_state_atom2);
  const modalState3 = useAtomValue(modal_state_atom3);
  const modalState4 = useAtomValue(modal_state_atom4);
  const modalState5 = useAtomValue(modal_state_atom5);
  const modalState6 = useAtomValue(modal_state_atom6);
  const modalState7 = useAtomValue(modal_state_atom7);
  const modalState8 = useAtomValue(modal_state_atom8);
  const modalState9 = useAtomValue(modal_state_atom9);
  const modalState10 = useAtomValue(modal_state_atom10);

  const modalStates = useMemo(
    () => [
      modalState1,
      modalState2,
      modalState3,
      modalState4,
      modalState5,
      modalState6,
      modalState7,
      modalState8,
      modalState9,
      modalState10,
    ],
    [
      modalState1,
      modalState2,
      modalState3,
      modalState4,
      modalState5,
      modalState6,
      modalState7,
      modalState8,
      modalState9,
      modalState10,
    ],
  );

  const hasOpenModal = modalStates.some((state) => state.isOpen);

  useEffect(() => {
    if (prevPathRef.current === location.pathname) {
      return;
    }
    prevPathRef.current = location.pathname;
    resetAllModals();
  }, [location.pathname, resetAllModals]);

  useEffect(() => {
    if (!hasOpenModal) {
      document.body.style.overflow = 'unset';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.paddingRight = '';
      document.documentElement.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    document.body.style.width = '100%';
    const scrollbarW = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarW > 0) {
      document.body.style.paddingRight = `${scrollbarW}px`;
    }
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.paddingRight = '';
      document.documentElement.style.overflow = '';
    };
  }, [hasOpenModal]);

  return (
    <>
      {modalStates.map((state, index) => {
        const depth = index + 1;
        if (!state.isOpen) {
          return null;
        }

        return (
          <CustomModal
            key={state.instanceKey ?? depth}
            modalState={{ ...state, depth }}
          />
        );
      })}
    </>
  );
};
