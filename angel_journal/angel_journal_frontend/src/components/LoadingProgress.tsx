import React from 'react';

interface LoadingProgressProps {
  isVisible: boolean;
  message?: string;
  progress?: number; // 0-100
  subMessage?: string;
}

/**
 * 진행 상황을 보여주는 로딩 컴포넌트
 */
export const LoadingProgress: React.FC<LoadingProgressProps> = ({
  isVisible,
  message = '처리 중입니다...',
  progress,
  subMessage,
}) => {
  if (!isVisible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '8px',
          textAlign: 'center',
          minWidth: '300px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
        }}
      >
        <div
          style={{
            fontSize: '18px',
            fontWeight: 'bold',
            marginBottom: '20px',
            color: '#333',
          }}
        >
          {message}
        </div>

        {progress !== undefined && (
          <div style={{ marginBottom: '15px' }}>
            <div
              style={{
                width: '100%',
                height: '8px',
                backgroundColor: '#f0f0f0',
                borderRadius: '4px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: '100%',
                  backgroundColor: '#007bff',
                  transition: 'width 0.3s ease',
                }}
              />
            </div>
            <div style={{ marginTop: '5px', fontSize: '14px', color: '#666' }}>
              {Math.round(progress)}% 완료
            </div>
          </div>
        )}

        {subMessage && (
          <div style={{ fontSize: '14px', color: '#666' }}>
            {subMessage}
          </div>
        )}

        <div
          style={{
            marginTop: '20px',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    </div>
  );
};