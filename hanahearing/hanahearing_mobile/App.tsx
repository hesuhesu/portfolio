import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import WebViewMain from './webview/WebViewMain.tsx';
import type { RootStackParamList } from './webview/navigation/types.ts';
import {
  getInitialFcmNotification,
  getInitialNotification,
  initializeFCM,
  onForegroundMessage,
  onNotificationOpenedApp,
  onNotificationPress,
  onTokenRefresh,
} from './webview/notifications/index.ts';
import { setFcmToken, syncOnTokenRefresh } from './webview/fcmTokenSync/fcmTokenStore.ts';
import { useEffect, useState } from 'react';

export default function App() {
  const Stack = createNativeStackNavigator<RootStackParamList>();
  const [fcmReady, setFcmReady] = useState(false);
  const [deepLinkUrl, setDeepLinkUrl] = useState<string | null>(null);

  useEffect(() => {
    initializeFCM()
      .then((token) => {
        setFcmToken(token);
        setFcmReady(true);
      })
      .catch((e) => {
        console.error('[FCM] 초기화 실패:', e);
        setFcmReady(true);
      });
  }, []);

  useEffect(() => {
    if (!fcmReady) return;
    const unsub = onForegroundMessage((msg) => {
      console.log('[FCM] 포그라운드 메시지:', msg);
    });
    return unsub;
  }, [fcmReady]);

  useEffect(() => {
    if (!fcmReady) return;
    const unsub = onTokenRefresh((token) => {
      console.log('[FCM] 토큰 갱신:', token.slice(0, 20) + '...');
      syncOnTokenRefresh(token);
    });
    return unsub;
  }, [fcmReady]);

  /** 포그라운드 알림 클릭 → click_action 경로로 WebView 이동 */
  useEffect(() => {
    if (!fcmReady) return;
    const unsub = onNotificationPress((notification) => {
      const path = notification.data?.click_action;
      if (path) {
        setDeepLinkUrl(path);
      }
    });
    return unsub;
  }, [fcmReady]);

  /** 포그라운드 notifee 알림이 남아 있던 경우(앱 재진입) click_action 경로로 이동 */
  useEffect(() => {
    if (!fcmReady) return;
    getInitialNotification().then((initialNotification) => {
      if (initialNotification) {
        const path = initialNotification.notification?.data?.click_action;
        if (path) {
          setDeepLinkUrl(path);
        }
      }
    });
  }, [fcmReady]);

  /** 백그라운드 상태에서 FCM 트레이 알림 탭 → click_action 경로로 WebView 이동 */
  useEffect(() => {
    if (!fcmReady) return;
    const unsub = onNotificationOpenedApp((remoteMessage) => {
      const path = remoteMessage.data?.click_action;
      if (typeof path === 'string' && path) {
        setDeepLinkUrl(path);
      }
    });
    return unsub;
  }, [fcmReady]);

  /** 앱 종료(killed) 상태에서 FCM 트레이 알림 탭으로 cold start → click_action 경로로 이동 */
  useEffect(() => {
    if (!fcmReady) return;
    getInitialFcmNotification().then((remoteMessage) => {
      const path = remoteMessage?.data?.click_action;
      if (typeof path === 'string' && path) {
        setDeepLinkUrl(path);
      }
    });
  }, [fcmReady]);

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName={'WebScreen'}
          screenOptions={{
            headerTitleAlign: 'center',
            headerTintColor: '#000',
            headerShadowVisible: false,
            headerShown: false,
          }}
        >
          <Stack.Screen name="WebScreen">
            {(props) => (
              <WebViewMain
                {...props}
                deepLinkUrl={deepLinkUrl}
                onDeepLinkConsumed={() => setDeepLinkUrl(null)}
              />
            )}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
