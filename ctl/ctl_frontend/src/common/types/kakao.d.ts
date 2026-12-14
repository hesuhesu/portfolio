// src/types/kakao.d.ts

interface KakaoAuthLoginOptions {
  success: (res: any) => void;
  fail: (err: any) => void;
  scope?: string; // 🔥 추가: scope 옵션
}

interface KakaoSDK {
  init(apiKey: string): void;
  isInitialized(): boolean;

  Auth: {
    login(options: KakaoAuthLoginOptions): void;

    authorize(options: {
      redirectUri: string;
      scope?: string; // 🔥 authorize에도 scope 사용 가능
    }): void;
  };

  API: {
    request(options: {
      url: string;
      data?: any;
      success?: (res: any) => void;
      fail?: (err: any) => void;
    }): Promise<any> | void;
  };
}

declare global {
  interface Window {
    Kakao: KakaoSDK;
  }
}

export {};
