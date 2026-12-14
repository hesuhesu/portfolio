import { Platform } from 'react-native';
import Tts from 'react-native-tts';
import {
  ambientRecorder,
  commentRecorder,
} from '../listening-session/audioRecorder';

type TtsVoice = {
  id: string;
  name?: string;
  language?: string;
};

/** iOS AVSpeechUtterance rate — setDefaultRate는 RN 0.85 BOOL* 브릿지 오류로 speak params로 전달 */
const IOS_SPEAK_RATE = 0.48;

let cachedIosVoiceId: string | null = null;

/** iOS — 녹음 세션 이후 playback 카테고리·한국어 음성 준비 */
export async function prepareNativeTts(lang = 'ko-KR'): Promise<void> {
  if (Platform.OS === 'ios') {
    if (ambientRecorder.isRecording()) {
      await ambientRecorder.stop();
    }
    if (commentRecorder.isRecording()) {
      await commentRecorder.stop();
    }
    // setDucking은 iOS RN 0.85+에서 BOOL* 브릿지 오류 — ignoreSilentSwitch만 사용
    await Tts.setIgnoreSilentSwitch('ignore');
  }

  const languageCandidates =
    Platform.OS === 'ios'
      ? Array.from(new Set([lang, 'ko-KR', 'ko']))
      : [lang];

  for (const candidate of languageCandidates) {
    try {
      await Tts.setDefaultLanguage(candidate);
      return;
    } catch {
      // 다음 후보 또는 iOS 음성 목록 폴백
    }
  }

  if (Platform.OS === 'ios') {
    await applyIosKoreanVoiceFallback();
  }
}

async function applyIosKoreanVoiceFallback(): Promise<void> {
  const voices = (await Tts.voices()) as TtsVoice[];
  const koVoice =
    voices.find((voice) => voice.language === 'ko-KR') ??
    voices.find((voice) => voice.language?.startsWith('ko'));

  if (!koVoice?.id) {
    return;
  }

  cachedIosVoiceId = koVoice.id;
  try {
    await Tts.setDefaultVoice(koVoice.id);
  } catch {
    // speak 시 iosVoiceId로 직접 지정
  }
}

/** 플랫폼별 TTS 속도 — iOS는 speak params rate 사용 (setDefaultRate BOOL* 오류 회피) */
export async function applyNativeTtsRate(): Promise<void> {
  if (Platform.OS !== 'android') {
    return;
  }
  await Tts.setDefaultRate(0.72, true);
}

/** 네이티브 TTS 중지 — iOS는 stop() BOOL* 오류로 no-op (패치 적용 후 활성화 가능) */
export async function stopNativeTts(): Promise<void> {
  if (Platform.OS === 'ios') {
    return;
  }
  await Tts.stop();
}

/** 네이티브 TTS 재생 */
export async function speakNativeTts(text: string): Promise<void> {
  await Tts.getInitStatus();
  await stopNativeTts();

  if (Platform.OS === 'ios') {
    await Tts.speak(text, {
      ...(cachedIosVoiceId ? { iosVoiceId: cachedIosVoiceId } : {}),
      rate: IOS_SPEAK_RATE,
    });
    return;
  }

  await Tts.speak(text, {
    androidParams: {
      KEY_PARAM_STREAM: 'STREAM_MUSIC',
    },
  });
}
