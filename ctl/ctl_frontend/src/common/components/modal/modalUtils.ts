import { ModalStateType } from './interface';

export const MODAL_MAX_DEPTH = 10;

const noop = () => undefined;

let modalInstanceSeq = 0;

export const createInitialModalState = (depth = 1): ModalStateType => ({
  isOpen: false,
  contents: null,
  type: '',
  depth,
  callback: noop,
  closeAction: noop,
  closeAction2: noop,
  cancelAction: noop,
  headerCloseAction: noop,
  className: '',
  title: '',
  noHeader: false,
  noCloseBtn: false,
  modalSize: 'sm',
  backdrop: 'static',
  btnText: '확인',
  btnText2: '취소',
  selectSwap: false,
  noIcon: false,
  isPosTop: false,
});

/** partial만 넘겨도 이전 depth 상태가 섞이지 않도록 기본값과 병합 */
export const createModalState = (
  partial: Partial<ModalStateType> & Pick<ModalStateType, 'isOpen'>,
): ModalStateType => {
  const depth = partial.depth ?? 1;
  return {
    ...createInitialModalState(depth),
    ...partial,
    depth,
    instanceKey: partial.instanceKey ?? ++modalInstanceSeq,
  };
};

export const getModalZIndex = (depth: number) => {
  const base = 1050;
  if (depth >= 1 && depth <= MODAL_MAX_DEPTH) {
    return base + (depth - 1) * 10;
  }
  return 9999;
};
