import AudioRecorderPlayer, {
  AudioEncoderAndroidType,
  AudioSourceAndroidType,
  AVEncoderAudioQualityIOSType,
  type AudioSet,
} from 'react-native-audio-recorder-player';
import ReactNativeBlobUtil from 'react-native-blob-util';

const recorder = AudioRecorderPlayer;

const audioSet: AudioSet = {
  AVFormatIDKeyIOS: 'aac',
  AVNumberOfChannelsKeyIOS: 1,
  AVSampleRateKeyIOS: 44100,
  AVEncoderAudioQualityKeyIOS: AVEncoderAudioQualityIOSType.medium,
  AudioEncoderAndroid: AudioEncoderAndroidType.AAC,
  AudioSourceAndroid: AudioSourceAndroidType.MIC,
};

function cachePath(filename: string): string {
  const dir = ReactNativeBlobUtil.fs.dirs.CacheDir;
  // iOS AVAudioRecorder는 file:// 없는 절대 경로 필요 (file:// 접두 시 녹음 실패)
  return `${dir}/${filename}`;
}

/** 네이티브 마이크 녹음 — pause/resume 지원 (싱글톤 레코더 공유) */
export class NativeAudioRecorder {
  private activePath: string | null = null;
  private recording = false;
  private paused = false;

  async start(fileName: string): Promise<string> {
    if (this.recording) {
      await this.stop();
    }
    const path = cachePath(fileName);
    await recorder.startRecorder(path, audioSet, true);
    this.activePath = path;
    this.recording = true;
    this.paused = false;
    return path;
  }

  async stop(): Promise<string | null> {
    if (!this.recording) return this.activePath;
    await recorder.stopRecorder();
    recorder.removeRecordBackListener();
    const path = this.activePath;
    this.recording = false;
    this.paused = false;
    return path;
  }

  async pause(): Promise<void> {
    if (!this.recording || this.paused) return;
    await recorder.pauseRecorder();
    this.paused = true;
  }

  async resume(): Promise<void> {
    if (!this.recording || !this.paused) return;
    await recorder.resumeRecorder();
    this.paused = false;
  }

  isRecording(): boolean {
    return this.recording;
  }

  isPaused(): boolean {
    return this.paused;
  }

  getActivePath(): string | null {
    return this.activePath;
  }

  async deleteFile(path: string | null | undefined): Promise<void> {
    if (!path) return;
    const normalized = path.replace('file://', '');
    const exists = await ReactNativeBlobUtil.fs.exists(normalized);
    if (exists) {
      await ReactNativeBlobUtil.fs.unlink(normalized);
    }
  }
}

export const ambientRecorder = new NativeAudioRecorder();
export const commentRecorder = new NativeAudioRecorder();

export function toPreviewUri(path: string | null): string | null {
  if (!path) return null;
  if (path.startsWith('file://')) return path;
  return `file://${path}`;
}
