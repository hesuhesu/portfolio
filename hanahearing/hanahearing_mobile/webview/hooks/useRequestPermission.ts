import { useEffect } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';

/**
 * OS 알림, 카메라, 위치 등 기기 권한 요청을 관리하는 훅
 *
 * 다음 두 파일에 권한 관련 세팅 필요
 * AndroidManifest.xml(android/app/src/main/AndroidManifest.xml)
 * Info.plist(ios/hanahearing_mobile/Info.plist)
 */
export default function useRequestPermission() {
  /**
   * 알림 권한 요청
   */
  const requestNotificationPermission = async () => {
    let notificationGranted = false;

    if (Platform.OS === 'ios') {
      // NOTE: iOS는 사용할 알림 패키지에 따라 다르게 커스텀 필요
      // ex) @react-native-community/push-notification-ios, @react-native-firebase/messaging 등
    } else if (Platform.OS === 'android') {
      if (Platform.Version >= 33) {
        const result = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        );

        notificationGranted = result === PermissionsAndroid.RESULTS.GRANTED;
      } else {
        notificationGranted = true; // Android 12 이하 설치 시 자동 허용
      }
    }

    console.log(
      `[Permissions - Notification] Permission ${
        notificationGranted ? 'granted' : 'denied'
      }`,
    );
  };

  /**
   * 카메라 권한 요청
   */
  const requestCameraPermission = async () => {
    let cameraGranted = false;

    if (Platform.OS === 'ios') {
      // NOTE: iOS는 선택적으로 권한 요청 가능 (Info.plist에 NSCameraUsageDescription 필요)
      cameraGranted = true;
    } else if (Platform.OS === 'android') {
      const result = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message:
            '에어컨 등록 시 QR 코드 스캔을 위해 카메라 접근 권한이 필요합니다.',
          buttonPositive: '확인',
        },
      );

      cameraGranted = result === PermissionsAndroid.RESULTS.GRANTED;
    }

    console.log(
      `[Permissions - Camera] Permission ${
        cameraGranted ? 'granted' : 'denied'
      }`,
    );
  };

  const requestLocationPermission = async () => {
    let locationGranted = false;

    if (Platform.OS === 'ios') {
      // NOTE: iOS는 선택적으로 권한 요청 가능 (Info.plist에 NSLocationWhenInUseUsageDescription 필요)
      locationGranted = true;
    } else if (Platform.OS === 'android') {
      const result = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: '위치 접근 권한이 필요합니다.',
          buttonPositive: '확인',
        },
      );

      locationGranted = result === PermissionsAndroid.RESULTS.GRANTED;
    }

    console.log(
      `[Permissions - Location] Permission ${
        locationGranted ? 'granted' : 'denied'
      }`,
    );
  };

  const requestPermissions = async () => {
    try {
      // NOTE: 필요한 권한 활성화하기
      // requestNotificationPermission();
      // requestCameraPermission();
      // requestLocationPermission();
    } catch (error) {
      console.error('[Permissions] Error requesting permissions:', error);
    }
  };

  useEffect(() => {
    requestPermissions();
  }, []);
}
