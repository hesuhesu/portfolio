import { useCallback, useEffect, useRef, useState } from 'react';
import {
  requestNativeTtsSpeak,
  requestNativeTtsStop,
  subscribeNativeTtsState,
  supportsNativeTts,
} from '@/common/utils/nativeBridge';

type UseTtsOptions = {
  lang?: string;
  /** 브라우저 speechSynthesis 기준 (1.0 = 보통) */
  rate?: number;
  /** 문구 준비·단계 변경 시 자동 재생 */
  autoPlay?: boolean;
};

function pickKoreanVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;

  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((voice) => voice.lang === 'ko-KR') ??
    voices.find((voice) => voice.lang.startsWith('ko')) ??
    null
  );
}

/** 브라우저 Web Speech API TTS — 가이드 등 읽어주기 */
export function useTts(text: string, options?: UseTtsOptions) {
  const lang = options?.lang ?? 'ko-KR';
  const rate = options?.rate ?? 0.85;
  const autoPlay = options?.autoPlay ?? false;
  const [isReading, setIsReading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const useNativeTts = supportsNativeTts();

  const isSupported =
    useNativeTts ||
    (typeof window !== 'undefined' && 'speechSynthesis' in window);

  const stop = useCallback(() => {
    if (!isSupported) return;
    if (useNativeTts) {
      requestNativeTtsStop();
      setIsReading(false);
      return;
    }
    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setIsReading(false);
  }, [isSupported, useNativeTts]);

  const speak = useCallback(() => {
    if (!isSupported || !text.trim()) return;
    setError(null);

    if (useNativeTts) {
      setIsReading(true);
      requestNativeTtsSpeak({ text, lang, rate });
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;

    const koVoice = pickKoreanVoice();
    if (koVoice) utterance.voice = koVoice;

    utterance.onend = () => {
      utteranceRef.current = null;
      setIsReading(false);
    };
    utterance.onerror = () => {
      utteranceRef.current = null;
      setIsReading(false);
      setError('브라우저 TTS 재생 중 오류가 발생했습니다.');
    };

    utteranceRef.current = utterance;
    setIsReading(true);
    window.speechSynthesis.speak(utterance);
  }, [isSupported, lang, rate, text, useNativeTts]);

  const toggle = useCallback(() => {
    if (isReading) {
      stop();
      return;
    }
    speak();
  }, [isReading, speak, stop]);

  // 단계·문구 변경 시 자동 재생, 언마운트 시 중지
  useEffect(() => {
    if (!autoPlay || !text.trim() || !isSupported) {
      return undefined;
    }

    speak();
    return () => {
      stop();
    };
  }, [autoPlay, isSupported, speak, stop, text]);

  useEffect(() => {
    if (!useNativeTts) {
      return undefined;
    }

    return subscribeNativeTtsState((payload) => {
      setIsReading(Boolean(payload.speaking));
      setError(payload.error ?? null);
    });
  }, [useNativeTts]);

  useEffect(() => {
    if (useNativeTts) {
      return undefined;
    }

    if (!isSupported) return undefined;

    const synth = window.speechSynthesis;
    const preloadVoices = () => synth.getVoices();
    synth.addEventListener('voiceschanged', preloadVoices);
    preloadVoices();

    return () => {
      synth.removeEventListener('voiceschanged', preloadVoices);
      synth.cancel();
    };
  }, [isSupported, useNativeTts]);

  return { isReading, toggle, stop, speak, isSupported, error };
}
