import i18n from 'i18next';
import { useSetAtom } from 'jotai';
import { showToastAtom } from '../state';

export const useHandleErrorCode = () => {
  const showToast = useSetAtom(showToastAtom);

  return ({
    code,
    string,
  }: {
    code: string | number | undefined;
    string?: string;
  }) => {
    const errorCode = String(code ?? '9999');
    const errorString = String(string);
    const key = `error:${errorCode}`;

    const message = i18n.t(key, { defaultValue: errorString || '' });

    showToast({
      string: message,
      type: 1,
    });
  };
};
