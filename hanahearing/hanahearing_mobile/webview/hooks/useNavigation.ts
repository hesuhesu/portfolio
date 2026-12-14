import { RefObject, useEffect, useState } from 'react';
import { Alert, BackHandler } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { WebViewNavigation } from 'react-native-webview/src/WebViewTypes.ts';

/**
 * 네비게이션 및 뒤로가기 동작을 관리하는 훅
 */
export default function useNavigation(webViewRef: RefObject<any>) {
  const isFocused = useIsFocused();
  const [navigationState, setNavigationState] = useState<any>({
    url: '',
    canGoBack: false,
  });

  /**
   * 네비게이션 상태 변경 처리
   */
  const changeNavigationState = (event: WebViewNavigation) => {
    event && setNavigationState({
      url: event.url,
      canGoBack: event.canGoBack,
    });
  };

  /**
   * 앱 종료 확인
   */
  const exitApp = async () => {
    Alert.alert('종료하시겠어요?', '확인을 누르면 종료합니다.', [
      {
        text: '취소',
        onPress: () => {},
        style: 'cancel',
      },
      { text: '확인', onPress: () => BackHandler.exitApp() },
    ]);
  };

  /**
   * 하드웨어 뒤로가기 버튼 리스너
   */
  useEffect(() => {
    if (!isFocused) {
      return;
    }

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        /**
         * 랜딩 페이지에서는 exitApp, 나머지 페이지에선 뒤로가도록 구성
         */
        if (webViewRef.current && !navigationState.url.includes('home')) {
          webViewRef.current.goBack();
        }
        if (webViewRef.current && navigationState.url.includes('home')) {
          exitApp();
        }

        return true;
      },
    );

    return () => {
      backHandler.remove();
    };
  }, [isFocused, navigationState.url, navigationState.canGoBack]);

  return { changeNavigationState };
}
