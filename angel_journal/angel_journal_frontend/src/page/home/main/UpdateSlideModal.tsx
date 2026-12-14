import React, { useState, useEffect } from 'react';

interface UpdateSlideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDontShowAgain?: () => void;
}

const UpdateSlideModal: React.FC<UpdateSlideModalProps> = ({
  isOpen,
  onClose,
  onDontShowAgain,
}) => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [position, setPosition] = useState({
    x: window.innerWidth - 520,
    y: 20,
  }); // 우상단 위치
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isImageHovered, setIsImageHovered] = useState(false);

  const slideImages = [
    `${import.meta.env.VITE_URL_PATH}/assets/update-images/slide1.png`,
    `${import.meta.env.VITE_URL_PATH}/assets/update-images/slide2.png`,
    `${import.meta.env.VITE_URL_PATH}/assets/update-images/slide3.png`,
    `${import.meta.env.VITE_URL_PATH}/assets/update-images/slide4.png`,
  ];

  const nextSlide = () => {
    if (currentSlide < slideImages.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleClose = () => {
    setCurrentSlide(0);
    onClose();
  };

  const handleDontShowAgain = () => {
    setCurrentSlide(0);
    if (onDontShowAgain) {
      onDontShowAgain();
    }
    onClose();
  };

  // 드래그 시작
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  // 드래그 중
  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y,
      });
    }
  };

  // 드래그 끝
  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // 드래그 이벤트 리스너
  useEffect(() => {
    if (isOpen) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.overflow = 'hidden'; // 배경 스크롤 방지
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, isDragging, dragOffset]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: position.y,
        left: position.x,
        zIndex: 9999,
        cursor: isDragging ? 'grabbing' : 'grab',
      }}
    >
      <div
        style={{
          backgroundColor: '#f8f9fa',
          borderRadius: '12px',
          padding: '10px',
          width: '500px',
          height: '750px',
          position: 'relative',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          border: '1px solid #e0e0e0',
          overflow: 'auto',
        }}
      >
        {/* 헤더 영역 (드래그 핸들) */}
        <div
          style={{
            background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
            margin: '-10px -10px -15px -10px',
            padding: '20px 15px',
            borderRadius: '12px 12px 0 0',
            cursor: 'grab',
            userSelect: 'none',
            position: 'relative',
            overflow: 'hidden',
          }}
          onMouseDown={handleMouseDown}
        >
          {/* 헤더 X 버튼 */}
          <button
            onClick={handleClose}
            style={{
              position: 'absolute',
              top: '15px',
              right: '15px',
              background: 'none',
              border: 'none',
              width: '30px',
              height: '30px',
              fontSize: '20px',
              cursor: 'pointer',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'opacity 0.2s ease',
              zIndex: 2,
              opacity: 0.8,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '1';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '0.8';
            }}
          >
            ×
          </button>
          {/* 배경 장식 */}
          <div
            style={{
              position: 'absolute',
              top: '-50%',
              right: '-20%',
              width: '100px',
              height: '100px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '50%',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '-30%',
              left: '-10%',
              width: '80px',
              height: '80px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '50%',
              pointerEvents: 'none',
            }}
          />

          {/* 아이콘과 제목 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              position: 'relative',
              zIndex: 1,
            }}
          >
            <div
              style={{
                fontSize: '24px',
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
              }}
            >
              ✨
            </div>
            <h2
              style={{
                margin: '0',
                color: 'white',
                fontSize: '20px',
                fontWeight: '600',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)',
                letterSpacing: '0.5px',
              }}
            >
              새로운 천사일지를 소개합니다!
            </h2>
            <div
              style={{
                fontSize: '24px',
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
              }}
            >
              👼
            </div>
          </div>

          {/* 서브 텍스트 */}
          <p
            style={{
              margin: '8px 0 0 0',
              color: 'rgba(255, 255, 255, 0.9)',
              fontSize: '14px',
              textAlign: 'center',
              textShadow: '0 1px 2px rgba(0,0,0,0.1)',
              position: 'relative',
              zIndex: 1,
            }}
          >
            새로워진 기능들을 확인해보세요
          </p>
        </div>

        {/* 이미지 영역 */}
        <div
          style={{
            position: 'relative',
            textAlign: 'center',
            marginBottom: '-15px',
            height: '630px',
            overflow: 'hidden',
            borderRadius: '8px',
          }}
          onMouseEnter={() => setIsImageHovered(true)}
          onMouseLeave={() => setIsImageHovered(false)}
        >
          <img
            src={slideImages[currentSlide]}
            alt={`슬라이드 ${currentSlide + 1}`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
            }}
          />

          {/* 이전 버튼 */}
          {currentSlide > 0 && isImageHovered && (
            <button
              onClick={prevSlide}
              style={{
                position: 'absolute',
                left: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                color: 'black',
                border: '1px solid rgba(204, 204, 204, 0.9)',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                fontSize: '18px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
                backdropFilter: 'blur(4px)',
                transition: 'all 0.2s ease-in-out',
                opacity: 1,
                animation: 'fadeIn 0.2s ease-in-out',
              }}
            >
              ‹
            </button>
          )}

          {/* 다음 버튼 */}
          {currentSlide < slideImages.length - 1 && isImageHovered && (
            <button
              onClick={nextSlide}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                color: 'black',
                border: '1px solid rgba(204, 204, 204, 0.9)',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                fontSize: '18px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
                backdropFilter: 'blur(4px)',
                transition: 'all 0.2s ease-in-out',
                opacity: 1,
                animation: 'fadeIn 0.2s ease-in-out',
              }}
            >
              ›
            </button>
          )}
        </div>

        {/* 슬라이드 인디케이터 */}
        {/* <div style={{ 
          textAlign: 'center', 
          fontSize: '12px',
          color: '#666',
          marginBottom: '5px',
          marginTop: '5px'
        }}>
          {currentSlide + 1} / {slideImages.length}
        </div> */}

        {/* 하단 버튼들 */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '10px',
            paddingTop: '5px',
            borderTop: '1px solid #e0e0e0',
          }}
        >
          <button
            onClick={handleDontShowAgain}
            style={{
              padding: '10px 20px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              flex: 1,
            }}
          >
            다시보지않기
          </button>
          <button
            onClick={handleClose}
            style={{
              padding: '10px 20px',
              backgroundColor: '#18afba',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              flex: 1,
            }}
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateSlideModal;
