import i18n from 'i18next';
import { useSetAtom } from 'jotai';
import { showToastAtom } from '../state';

export const useHandleErrorCode = () => {
  const showToast = useSetAtom(showToastAtom);

  return ({code, string}:{code: string | number | undefined; string?: string}) => {
    const errorCode = String(code ?? '9999');

    // i18n이 없거나 fallback용 처리도 포함
    // showToast 에서 string 을 주지 않아도 되는데, 일단 공통으로 받을 수 있게 설정 
    const message =
      i18n.t(`error:${errorCode}`) !== `error:${errorCode}`
        ? i18n.t(`error:${errorCode}`)
        : `오류가 발생했습니다. (코드: ${errorCode})`;

        // 나중에 code 분기 완료시 if (string) 문 지우시면 됩니다
      if (string) {
        showToast({
          string: string,
          type: 1,
        });
      }
      else {
        showToast({
          string: message,
          type: 1,
        });
      }
    }
};
