import { ReactNode } from 'react';

export type ModalStateType = {
  isOpen: boolean;
  contents: ReactNode | string | null;
  footerContents?:
    | React.ReactNode
    | ((args: { close: () => void; confirm: () => void }) => React.ReactNode);
  type: 'alert' | 'confirm' | '' | 'warning' | 'error' | 'next';
  depth?: number;
  callback?: () => any | Promise<any>;
  closeAction?: () => any | Promise<any>;
  className?: string;
  headerClassName?: string;
  titleClassName?: string;
  bodyClassName?: string;
  footerClassName?: string;
  title?: string;
  noHeader?: boolean;
  noCloseBtn?: boolean;
  modalSize?: 'xxl' | 'xl' | 'lg' | 'md' | 'sm' | undefined;
  backdrop?: 'static' | true;
  keyboard?: boolean;
};

export type ModalInnerDefaultType = {
  args?: any;
  cancelCallback?: () => any;
  /**
   * 해당 Inner를 감싸고 있는 모달의 depth
   */
  modalDepth: number;
};

export type ModalInnerConfirmEssentialType<T> = {
  confirmCallback: (item: T) => any;
};

export type ModalInnerConfirmType<T, S = {}> = ModalInnerDefaultType &
  ModalInnerConfirmEssentialType<T> &
  S;
export type ModalInnerAlertType<S = {}> = ModalInnerDefaultType & S;
