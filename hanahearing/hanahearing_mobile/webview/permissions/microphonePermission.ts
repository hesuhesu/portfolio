import { PermissionsAndroid, Platform } from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { ambientRecorder } from '../listening-session/audioRecorder';

const MIC_PERMISSION_RATIONALE = {
  title: '마이크 권한',
  message: '청취 기록을 위해 마이크 접근 권한이 필요합니다.',
  buttonPositive: '허용',
  buttonNegative: '거부',
};

const IOS_PROBE_FILE = 'mic-permission-probe.m4a';

/** Android RECORD_AUDIO / iOS AVAudioSession — 네이티브 녹음 전 권한 */
export async function requestMicrophonePermission(): Promise<boolean> {
  if (Platform.OS === 'ios') {
    if (ambientRecorder.isRecording()) {
      return true;
    }

    try {
      await ambientRecorder.start(IOS_PROBE_FILE);
      await ambientRecorder.stop();
      const probePath = `${ReactNativeBlobUtil.fs.dirs.CacheDir}/${IOS_PROBE_FILE}`;
      await ambientRecorder.deleteFile(probePath);
      return true;
    } catch {
      return false;
    }
  }

  if (Platform.OS !== 'android') {
    return false;
  }

  const alreadyGranted = await PermissionsAndroid.check(
    PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
  );
  if (alreadyGranted) {
    return true;
  }

  const result = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
    MIC_PERMISSION_RATIONALE,
  );

  return result === PermissionsAndroid.RESULTS.GRANTED;
}
