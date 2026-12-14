import Config from 'react-native-config';
import WebView from 'react-native-webview';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Linking, Platform, StatusBar, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import useNavigation from './hooks/useNavigation.ts';
import useBridgeHandler from './hooks/useBridgeHandler.ts';
import useRequestPermission from './hooks/useRequestPermission.ts';
import { WebViewMessage } from 'react-native-webview/lib/WebViewTypes';
import { WebViewNavigation } from 'react-native-webview/src/WebViewTypes.ts';
import { buildSafeAreaInjectScript } from './safeAreaInject.ts';
import type { RootStackParamList } from './navigation/types';

/** WebView는 풀스크린 — safe area는 웹 CSS 변수로만 처리(이중 패딩 방지) */
function resolveWebSafeAreaInsets(insets: {
  top: number;
  bottom: number;
  left: number;
  right: number;
}) {
  if (Platform.OS !== 'android' || insets.top > 0) {
    return insets;
  }
  const statusBarHeight = StatusBar.currentHeight ?? 0;
  return { ...insets, top: statusBarHeight };
}

interface WebViewMainProps extends NativeStackScreenProps<
  RootStackParamList,
  'WebScreen'
> {
  deepLinkUrl: string | null;
  onDeepLinkConsumed: () => void;
}

/** WebView·딥링크 HTML 캐시 방지용 timestamp 쿼리 */
function appendCacheBuster(url: string): string {
  try {
    const parsed = new URL(url);
    parsed.searchParams.set('_t', String(Date.now()));
    return parsed.toString();
  } catch {
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}_t=${Date.now()}`;
  }
}

/**
 * 알림 click_action(경로) → 실제 로드할 절대 URL 조합.
 * 웹 앱 베이스는 API_BASE_URL(origin+context, 예: .../hanahearing_mo) 기준.
 * (WEBVIEW_URL 은 진입 경로 전용 — 딥링크 베이스는 API_BASE_URL 사용)
 */
function buildDeepLinkUrl(clickAction: string): string {
  if (/^https?:\/\//i.test(clickAction)) {
    return appendCacheBuster(clickAction);
  }
  const base = (Config.API_BASE_URL ?? Config.WEBVIEW_URL ?? '')
    .replace(/\/login\/?$/i, '')
    .replace(/\/+$/, '');
  const path = clickAction.startsWith('/') ? clickAction : `/${clickAction}`;
  return appendCacheBuster(`${base}${path}`);
}

export default function WebViewMain({
  deepLinkUrl,
  onDeepLinkConsumed,
}: WebViewMainProps) {
  const webviewUrl = useMemo(
    () => appendCacheBuster(Config.WEBVIEW_URL ?? ''),
    [],
  );
  const rawInsets = useSafeAreaInsets();
  const insets = useMemo(
    () => resolveWebSafeAreaInsets(rawInsets),
    [rawInsets.bottom, rawInsets.left, rawInsets.right, rawInsets.top],
  );

  const [userAgent, setUserAgent] = useState<string | null>(null);
  const [isWebViewLoaded, setIsWebViewLoaded] = useState(false);
  const webViewRef = useRef<WebView>(null);

  useRequestPermission();
  const { changeNavigationState } = useNavigation(webViewRef);
  const { dispatchBridgeEvent } = useBridgeHandler(webViewRef);

  /**
   * 알림 클릭으로 수신된 deepLink → 절대 URL로 WebView 이동.
   * cold start 시 알림 메시지가 WebView 로드보다 먼저 도착할 수 있어, 로드 완료 후에 주입한다.
   */
  useEffect(() => {
    if (!deepLinkUrl || !isWebViewLoaded) return;
    const fullUrl = buildDeepLinkUrl(deepLinkUrl);
    webViewRef.current?.injectJavaScript(
      `window.location.href = ${JSON.stringify(fullUrl)}; true;`,
    );
    onDeepLinkConsumed();
  }, [deepLinkUrl, isWebViewLoaded]);

  const safeAreaScript = useMemo(
    () => buildSafeAreaInjectScript(insets),
    [insets],
  );

  useEffect(() => {
    if (!userAgent) return;
    webViewRef.current?.injectJavaScript(safeAreaScript);
  }, [safeAreaScript, userAgent]);

  if (!userAgent) {
    return (
      <View style={styles.shell}>
        <WebView
          style={styles.hiddenProbe}
          source={{ html: '<html></html>' }}
          injectedJavaScript="window.ReactNativeWebView.postMessage(navigator.userAgent)"
          onMessage={(e) => setUserAgent(`${e.nativeEvent.data} webview-ua`)}
        />
      </View>
    );
  }

  return (
    <View style={styles.shell}>
      <WebView
        ref={webViewRef}
        userAgent={userAgent}
        source={{
          uri: webviewUrl,
        }}
        onMessage={(event: WebViewMessage) => dispatchBridgeEvent(event)}
        onLoadEnd={() => setIsWebViewLoaded(true)}
        onNavigationStateChange={(event: WebViewNavigation) =>
          changeNavigationState(event)
        }
        originWhitelist={['intent', 'http', 'https', 'tel:*']}
        onShouldStartLoadWithRequest={(request) => {
          if (request.url.startsWith('tel:')) {
            void Linking.openURL(request.url);
            return false;
          }
          return true;
        }}
        mixedContentMode={'always'}
        style={styles.webview}
        scrollEnabled={true}
        javaScriptCanOpenWindowsAutomatically={true}
        allowFileAccess={true}
        allowFileAccessFromFileURLs={true}
        allowUniversalAccessFromFileURLs={true}
        domStorageEnabled={true}
        webviewDebuggingEnabled={true}
        injectedJavaScriptBeforeContentLoaded={safeAreaScript}
        injectedJavaScript={safeAreaScript}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    flex: 1,
    backgroundColor: '#fff',
  },
  webview: {
    flex: 1,
    backgroundColor: '#fff',
  },
  hiddenProbe: {
    height: 0,
    width: 0,
    opacity: 0,
  },
});
