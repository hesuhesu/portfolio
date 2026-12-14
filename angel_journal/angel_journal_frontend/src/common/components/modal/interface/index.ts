import { ReactNode } from 'react';

export type ModalStateType = {
  isOpen: boolean;
  contents: ReactNode | string | null;
  footerContents?:
    | React.ReactNode
    | ((args: { close: () => void; confirm: () => void }) => React.ReactNode);
  type: 'alert' | 'select' | '' | 'custom';
  depth?: number;
  width?: string;
  callback?: () => any;
  closeAction?: () => any;
  className?: string;
  closeIconSrc?: string;
  headerClassName?: string;
  titleClassName?: string;
  bodyClassName?: string;
  footerClassName?: string;
  title?: string;
  subTitle?: ReactNode | string | null;
  noHeader?: boolean;
  noCloseBtn?: boolean;
  modalSize?: 'xxl' | 'xl' | 'lg' | 'md' | 'sm' | undefined;
  backdrop?: true | false | 'static';
  btnText?: string;
  btnText2?: string;
  selectSwap?: boolean;
  notCloseAction?: boolean;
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
