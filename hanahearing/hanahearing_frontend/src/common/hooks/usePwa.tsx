import { useEffect, useState } from 'react';

export function usePwa() {
  const userAgent =
    navigator.userAgent || navigator.vendor || (window as any).opera;
  const [deviceType, setDeviceType] = useState<
    'ios-safari' | 'ios-nonSafari' | 'aos' | 'aos-tablet' | 'pc' | ''
  >('');

  // pwa 상에서 동작하는지 여부
  const isRunningAsPwa =
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as any).standalone === true;

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    const isSafari = /safari/.test(ua) && !/chrome|crios|fxios/.test(ua);

    if (/iphone/.test(ua)) {
      setDeviceType(isSafari ? 'ios-safari' : 'ios-nonSafari');
    } else if (/android/.test(ua)) {
      const isTablet = !/mobile/.test(ua);
      setDeviceType(isTablet ? 'aos-tablet' : 'aos');
    } else {
      setDeviceType('pc');
    }
  }, []);

  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const promptInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt(); // 설치 배너 표시

    setDeferredPrompt(null);
  };

  return {
    deviceType,
    isRunningAsPwa,
    promptInstall,
    userAgent,
    canInstall: !!deferredPrompt,
  };
}

export function AosPwaBanner({
  onInstall,
  onClose,
}: {
  onInstall: () => void;
  onClose: () => void;
}) {
  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        backgroundColor: '#fff',
        borderTop: '1px solid #e5e7eb',
        padding: '14px 16px',
      }}
      className="pwa-banner"
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 10,
        }}
      >
        <img
          src={`${process.env.PUBLIC_URL}/logo_anos.svg`}
          width={30}
          height={30}
          style={{ borderRadius: 8 }}
        />
        <div style={{ flex: 1 }}>
          <p style={{ margin: 0, fontSize: 14, fontWeight: 500 }}>
            앱으로 설치하기
          </p>
          <p style={{ margin: 0, fontSize: 12, color: '#6b7280' }}>
            홈 화면 추가
          </p>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {/*<button*/}
        {/*  onClick={onClose}*/}
        {/*  style={{*/}
        {/*    flex: 1,*/}
        {/*    padding: '8px 0',*/}
        {/*    fontSize: 13,*/}
        {/*    border: '1px solid #d1d5db',*/}
        {/*    borderRadius: 8,*/}
        {/*    background: 'none',*/}
        {/*    color: '#6b7280',*/}
        {/*    cursor: 'pointer',*/}
        {/*  }}*/}
        {/*>*/}
        {/*  나중에*/}
        {/*</button>*/}
        <button
          onClick={onInstall}
          style={{
            flex: 2,
            padding: '8px 0',
            fontSize: 13,
            border: 'none',
            borderRadius: 8,
            background: '#185FA5',
            color: '#fff',
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          설치하기
        </button>
      </div>
    </div>
  );
}

export default function IosPwaBanner({ onClose }: { onClose: () => void }) {
  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        backgroundColor: '#fff',
        borderTop: '1px solid #e5e7eb',
        padding: '14px 16px',
      }}
      className="pwa-banner"
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 10,
        }}
      >
        <img
          src={`${process.env.PUBLIC_URL}/logo_anos.svg`}
          width={30}
          height={30}
          style={{ borderRadius: 8 }}
        />
        <div style={{ flex: 1 }}>
          <p style={{ margin: 0, fontSize: 14, fontWeight: 500 }}>
            홈 화면에 추가하기
          </p>
          <p style={{ margin: 0, fontSize: 12, color: '#6b7280' }}>
            사파리(Safari)에서 설치 가능
          </p>
        </div>
        {/*<button*/}
        {/*  onClick={onClose}*/}
        {/*  style={{*/}
        {/*    padding: '6px 10px',*/}
        {/*    fontSize: 12,*/}
        {/*    border: '1px solid #d1d5db',*/}
        {/*    borderRadius: 8,*/}
        {/*    background: 'none',*/}
        {/*    color: '#6b7280',*/}
        {/*    cursor: 'pointer',*/}
        {/*  }}*/}
        {/*>*/}
        {/*  닫기*/}
        {/*</button>*/}
      </div>
      <div
        style={{
          background: '#f3f4f6',
          borderRadius: 8,
          padding: '10px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        {[
          '하단 공유 버튼을 탭하세요',
          '"홈 화면에 추가"를 선택하세요',
          '오른쪽 상단 "추가"를 탭하세요',
        ].map((text, i) => (
          <div
            key={i}
            style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}
          >
            <span
              style={{
                width: 18,
                height: 18,
                borderRadius: '50%',
                background: '#dbeafe',
                color: '#1e40af',
                fontSize: 10,
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {i + 1}
            </span>
            <span style={{ fontSize: 12, color: '#374151', lineHeight: 1.5 }}>
              {text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
