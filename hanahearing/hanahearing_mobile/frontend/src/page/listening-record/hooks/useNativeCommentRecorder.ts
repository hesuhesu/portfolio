import { useCallback, useEffect, useState } from 'react';
import { isInAppWebView } from '@/common/utils/webViewSafeArea';
import {
  BRIDGE_CODE,
  type CommentRecordStatePayload,
} from '@/common/bridge/listeningBridgeTypes';
import {
  postBridgeCode,
  subscribeNativeBridge,
} from '@/common/bridge/nativeBridge';
import { useAudioRecorder } from './useAudioRecorder';

type UseNativeCommentRecorderOptions = {
  sessionId: string | null | undefined;
};

/** 자유기술 음성 — WebView는 네이티브, 브라우저는 MediaRecorder */
export function useNativeCommentRecorder({
  sessionId,
}: UseNativeCommentRecorderOptions) {
  const webRecorder = useAudioRecorder();
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecording, setHasRecording] = useState(false);
  const [previewUri, setPreviewUri] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isNative = isInAppWebView() && Boolean(sessionId);

  useEffect(() => {
    if (!isNative || !sessionId) return;

    return subscribeNativeBridge((message) => {
      if (message.code !== BRIDGE_CODE.COMMENT_RECORD_STATE) return;
      const payload = message.payload as CommentRecordStatePayload;
      if (payload.sessionId !== sessionId) return;

      setIsRecording(payload.isRecording);
      setHasRecording(payload.hasRecording);
      setPreviewUri(payload.previewUri ?? null);
    });
  }, [isNative, sessionId]);

  const startRecording = useCallback(async () => {
    if (!isNative || !sessionId) {
      await webRecorder.startRecording();
      return;
    }
    setError(null);
    postBridgeCode(BRIDGE_CODE.COMMENT_RECORD_START, { sessionId });
  }, [isNative, sessionId, webRecorder]);

  const stopRecording = useCallback(async () => {
    if (!isNative || !sessionId) {
      webRecorder.stopRecording();
      return;
    }
    postBridgeCode(BRIDGE_CODE.COMMENT_RECORD_STOP, { sessionId });
  }, [isNative, sessionId, webRecorder]);

  const clearRecording = useCallback(async () => {
    if (!isNative || !sessionId) {
      webRecorder.clearRecording();
      return;
    }
    postBridgeCode(BRIDGE_CODE.COMMENT_RECORD_CLEAR, { sessionId });
    setPreviewUri(null);
    setHasRecording(false);
  }, [isNative, sessionId, webRecorder]);

  if (!isNative) {
    return {
      isRecording: webRecorder.isRecording,
      hasRecording: Boolean(webRecorder.audioBlob),
      previewUri: webRecorder.audioUrl,
      audioBlob: webRecorder.audioBlob,
      error: webRecorder.error,
      startRecording: webRecorder.startRecording,
      stopRecording: webRecorder.stopRecording,
      clearRecording: webRecorder.clearRecording,
      isNative: false,
    };
  }

  return {
    isRecording,
    hasRecording,
    previewUri,
    audioBlob: null,
    error,
    startRecording,
    stopRecording,
    clearRecording,
    isNative: true,
  };
}
