import messaging, { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import notifee, { AndroidImportance, EventType } from '@notifee/react-native';
import { Platform, PermissionsAndroid } from 'react-native';
import firebase from '@react-native-firebase/app';

/**
 * FCM 푸시 알림 모듈
 * - 알림 채널 생성 (Android)
 * - 권한 요청
 * - 토큰 획득 / 갱신
 * - 포그라운드 메시지 수신 핸들러
 */

const CHANNEL_ID = 'ema_notification';

/**
 * Android 알림 채널 생성 (Android 8.0+)
 * 앱 시작 시 한 번만 호출
 */
async function createNotificationChannel() {
  if (Platform.OS !== 'android') return;
  await notifee.createChannel({
    id: CHANNEL_ID,
    name: 'EMA 알림',
    description: '하나히어링 EMA 청취기록 알림',
    importance: AndroidImportance.HIGH,
  });
}

/**
 * 알림 권한 요청
 * - Android 13+ (API 33): 런타임 POST_NOTIFICATIONS
 * - iOS: UNUserNotificationCenter authorization
 */
export async function requestNotificationPermission(): Promise<boolean> {
  if (Platform.OS === 'android' && Platform.Version >= 33) {
    const result = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );
    return result === PermissionsAndroid.RESULTS.GRANTED;
  }

  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;
  return enabled;
}

/**
 * FCM 등록 토큰 획득 (없으면 null)
 */
export async function getFCMToken(): Promise<string | null> {
  try {
    if (Platform.OS === 'ios') {
      await messaging().registerDeviceForRemoteMessages();
    }
    return await messaging().getToken();
  } catch (e) {
    console.error('[FCM] getToken error:', e);
    return null;
  }
}

/**
 * 토큰 갱신 콜백 등록
 * 새 기기/재설치/토큰 만료 시 서버에 새 토큰을 전송해야 함
 */
export function onTokenRefresh(handler: (token: string) => void): () => void {
  return messaging().onTokenRefresh(handler);
}

/**
 * 포그라운드 메시지 수신 시 notifee 알림 표시
 */
export function onForegroundMessage(
  handler?: (message: FirebaseMessagingTypes.RemoteMessage) => void,
): () => void {
  return messaging().onMessage(async (remoteMessage) => {
    await notifee.displayNotification({
      title: remoteMessage.notification?.title ?? '하나히어링',
      body: remoteMessage.notification?.body ?? '',
      data: remoteMessage.data as Record<string, string>,
      android: {
        channelId: CHANNEL_ID,
        pressAction: { id: 'default' },
      },
    });
    handler?.(remoteMessage);
  });
}

/**
 * 알림 탭/클릭 핸들러 등록
 */
export function onNotificationPress(
  handler: (notification: { data?: Record<string, string> }) => void,
): () => void {
  return notifee.onForegroundEvent((event) => {
    if (event.type === EventType.PRESS) {
      handler(event.detail.notification);
    }
  });
}

/**
 * 백그라운드 알림 초기 클릭 처리 (notifee 로 표시한 포그라운드 알림이 남아 있는 경우)
 */
export function getInitialNotification() {
  return notifee.getInitialNotification();
}

/**
 * 백그라운드 상태에서 FCM 알림(트레이) 탭으로 앱 진입 시 호출.
 * 백엔드가 notification+data 로 보내면 OS 가 트레이에 직접 표시 → 탭 이벤트는 Firebase Messaging 으로 온다.
 */
export function onNotificationOpenedApp(
  handler: (message: FirebaseMessagingTypes.RemoteMessage) => void,
): () => void {
  return messaging().onNotificationOpenedApp(handler);
}

/**
 * 앱 종료(killed) 상태에서 FCM 알림 탭으로 cold start 진입 시 초기 메시지 반환.
 */
export function getInitialFcmNotification() {
  return messaging().getInitialNotification();
}

/**
 * FCM 초기화 — App 진입 시 한 번만 호출
 * 권한 요청, 채널 생성 후 토큰 반환
 */
export async function initializeFCM(): Promise<string | null> {
  try {
    // RN 0.85 New Architecture에서 Firebase TurboModule 런타임 타이밍 이슈 방지
    // https://github.com/invertase/react-native-firebase/issues/8509
    if (!firebase.apps.length) {
      await firebase.initializeApp();
    }
    await createNotificationChannel();
    const permissionGranted = await requestNotificationPermission();
    if (!permissionGranted) {
      console.warn('[FCM] 알림 권한 거부됨');
      return null;
    }
    const token = await getFCMToken();
    console.log('[FCM] 초기화 완료, token:', token ? token.slice(0, 20) + '...' : 'null');
    return token;
  } catch (e) {
    console.error('[FCM] 초기화 오류:', e);
    return null;
  }
}
