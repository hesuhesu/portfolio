/**
 * @format
 */

import { AppRegistry } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import App from './App';
import { name as appName } from './app.json';

// 백그라운드/종료 상태 메시지 핸들러 등록(필수).
// 백엔드는 notification+data 로 보내 OS 가 트레이에 직접 표시하므로 여기선 별도 처리 없음.
// 알림 탭 진입 경로는 App.tsx 의 onNotificationOpenedApp/getInitialNotification 이 담당한다.
messaging().setBackgroundMessageHandler(async () => {});

AppRegistry.registerComponent(appName, () => App);
