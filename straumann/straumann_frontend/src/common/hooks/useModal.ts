import { useAtom } from 'jotai';
import { ModalStateType } from '../components/modal/interface';
import {
  initialModalState,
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

/**
 * 전역 모달 함수
 * @returns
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

  const resetModal = (depth: number) => {
    switch (depth) {
      case 1:
        setModalState(initialModalState);
        break;
      case 2:
        setModalState2(initialModalState);
        break;
      case 3:
        setModalState3(initialModalState);
        break;
      case 4:
        setModalState4(initialModalState);
        break;
      case 5:
        setModalState5(initialModalState);
        break;
      case 6:
        setModalState6(initialModalState);
        break;
      case 7:
        setModalState7(initialModalState);
        break;
      case 8:
        setModalState8(initialModalState);
        break;
      case 9:
        setModalState9(initialModalState);
        break;
      case 10:
        setModalState10(initialModalState);
        break;
    }
  };

  const handleModal = ({ ...props }: ModalStateType) => {
    if (props.depth) {
      switch (props.depth) {
        case 1:
          setModalState({
            ...props,
          });
          break;
        case 2:
          setModalState2({
            ...props,
          });
          break;
        case 3:
          setModalState3({
            ...props,
          });
          break;
        case 4:
          setModalState4({
            ...props,
          });
          break;
        case 5:
          setModalState5({
            ...props,
          });
          break;
        case 6:
          setModalState6({
            ...props,
          });
          break;
        case 7:
          setModalState7({
            ...props,
          });
          break;
        case 8:
          setModalState8({
            ...props,
          });
          break;
        case 9:
          setModalState9({
            ...props,
          });
          break;
        case 10:
          setModalState10({
            ...props,
          });
          break;
      }
    } else {
      setModalState({
        ...props,
      });
    }
  };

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
    resetModal,
    handleModal,
  };
};
