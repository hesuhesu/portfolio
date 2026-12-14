import { useEffect, useState } from 'react';

declare global {
  interface Window {
    kakao: any;
  }
}

type KakaoMapSdkState = {
  ready: boolean;
  error: string | null;
};

/**
 * 카카오 지도 JS SDK 로더
 * - services(geocoder) 포함
 */
export const useKakaoMapSdk = (enabled = true) => {
  const [state, setState] = useState<KakaoMapSdkState>({
    ready: false,
    error: null,
  });

  useEffect(() => {
    if (!enabled) {
      setState({ ready: false, error: null });
      return;
    }

    const appKey = import.meta.env.VITE_KAKAO_JS_KEY as string | undefined;
    if (!appKey) {
      setState({ ready: false, error: 'VITE_KAKAO_JS_KEY 누락' });
      return;
    }

    if (window.kakao?.maps) {
      setState({ ready: true, error: null });
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-kakao-maps-sdk="true"]',
    );

    const handleLoaded = () => {
      try {
        window.kakao.maps.load(() => {
          setState({ ready: true, error: null });
        });
      } catch {
        setState({ ready: false, error: '카카오 지도 SDK 초기화 실패' });
      }
    };

    if (existing) {
      existing.addEventListener('load', handleLoaded);
      return () => existing.removeEventListener('load', handleLoaded);
    }

    const script = document.createElement('script');
    script.dataset.kakaoMapsSdk = 'true';
    script.async = true;
    script.src = `//dapi.kakao.com/v2/maps/sdk.js?appkey=${appKey}&autoload=false&libraries=services`;
    script.addEventListener('load', handleLoaded);
    script.addEventListener('error', () =>
      setState({ ready: false, error: '카카오 지도 SDK 로드 실패' }),
    );
    document.body.appendChild(script);

    return () => {
      script.removeEventListener('load', handleLoaded);
      document.body.removeChild(script);
    };
  }, [enabled]);

  return state;
};
