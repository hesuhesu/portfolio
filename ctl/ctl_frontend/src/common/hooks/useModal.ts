import { useAtom } from 'jotai';
import { useCallback } from 'react';
import { ModalStateType } from '../components/modal/interface';
import {
  createInitialModalState,
  createModalState,
  MODAL_MAX_DEPTH,
} from '../components/modal/modalUtils';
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
} from '../components/modal/state';

type ModalSetter = (state: ModalStateType) => void;

/**
 * 전역 모달 hook
 * @description handleModal(기존) + alertModal/errorModal 단축 API. select·custom 등은 handleModal 유지.
 */
export const useModal = () => {
  const [modalState, setModalState] =
    useAtom<ModalStateType>(modal_state_atom1);
  const [modalState2, setModalState2] =
    useAtom<ModalStateType>(modal_state_atom2);
  const [modalState3, setModalState3] =
    useAtom<ModalStateType>(modal_state_atom3);
  const [modalState4, setModalState4] =
    useAtom<ModalStateType>(modal_state_atom4);
  const [modalState5, setModalState5] =
    useAtom<ModalStateType>(modal_state_atom5);
  const [modalState6, setModalState6] =
    useAtom<ModalStateType>(modal_state_atom6);
  const [modalState7, setModalState7] =
    useAtom<ModalStateType>(modal_state_atom7);
  const [modalState8, setModalState8] =
    useAtom<ModalStateType>(modal_state_atom8);
  const [modalState9, setModalState9] =
    useAtom<ModalStateType>(modal_state_atom9);
  const [modalState10, setModalState10] =
    useAtom<ModalStateType>(modal_state_atom10);

  const setters: ModalSetter[] = [
    setModalState,
    setModalState2,
    setModalState3,
    setModalState4,
    setModalState5,
    setModalState6,
    setModalState7,
    setModalState8,
    setModalState9,
    setModalState10,
  ];

  const modalStates = [
    modalState,
    modalState2,
    modalState3,
    modalState4,
    modalState5,
    modalState6,
    modalState7,
    modalState8,
    modalState9,
    modalState10,
  ];

  const resetModalFrom = useCallback(
    (fromDepth: number) => {
      for (let depth = fromDepth; depth <= MODAL_MAX_DEPTH; depth += 1) {
        setters[depth - 1](createInitialModalState(depth));
      }
    },
    [
      setModalState,
      setModalState2,
      setModalState3,
      setModalState4,
      setModalState5,
      setModalState6,
      setModalState7,
      setModalState8,
      setModalState9,
      setModalState10,
    ],
  );

  const resetModal = useCallback(
    (depth: number) => {
      resetModalFrom(depth);
    },
    [resetModalFrom],
  );

  /** 지정 depth만 닫음 (상위 depth 알림 등은 유지) */
  const closeModal = useCallback(
    (depth: number) => {
      if (depth < 1 || depth > MODAL_MAX_DEPTH) {
        return;
      }
      setters[depth - 1](createInitialModalState(depth));
    },
    [
      setModalState,
      setModalState2,
      setModalState3,
      setModalState4,
      setModalState5,
      setModalState6,
      setModalState7,
      setModalState8,
      setModalState9,
      setModalState10,
    ],
  );

  const resetAllModals = useCallback(() => {
    resetModalFrom(1);
  }, [resetModalFrom]);

  const handleModal = useCallback(
    (props: ModalStateType) => {
      const depth = props.depth ?? 1;
      const nextState = createModalState({ ...props, depth });

      if (nextState.isOpen) {
        resetModalFrom(depth + 1);
      }

      setters[depth - 1](nextState);
    },
    [
      resetModalFrom,
      setModalState,
      setModalState2,
      setModalState3,
      setModalState4,
      setModalState5,
      setModalState6,
      setModalState7,
      setModalState8,
      setModalState9,
      setModalState10,
    ],
  );

  /** 단순 알림 — `(메시지)` 또는 `(메시지, depth)`. window.alert 와 이름 구분 */
  const alertModal = useCallback(
    (contents: string, depth = 1) => {
      handleModal({
        isOpen: true,
        type: 'alert',
        contents,
        depth,
      });
    },
    [handleModal],
  );

  /** 에러 알림 — 시그니처·depth 정책은 alertModal과 동일 */
  const errorModal = useCallback(
    (contents: string, depth = 1) => {
      handleModal({
        isOpen: true,
        type: 'error',
        contents,
        depth,
      });
    },
    [handleModal],
  );

  return {
    modalState,
    modalState2,
    modalState3,
    modalState4,
    modalState5,
    modalState6,
    modalState7,
    modalState8,
    modalState9,
    modalState10,
    modalStates,
    resetModal,
    closeModal,
    resetAllModals,
    handleModal,
    alertModal,
    errorModal,
  };
};
