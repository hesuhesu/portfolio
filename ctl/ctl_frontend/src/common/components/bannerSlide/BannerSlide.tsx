import { CSSProperties, useEffect, useRef, useState } from 'react';

interface BannerItem {
  imageUrl: string;
  linkUrl?: string; // 새로 추가: 각 배너의 링크 URL
  // target 속성 제거 - 항상 _blank로 고정
}

interface BannerSlideProps {
  banners: BannerItem[]; // string[]에서 BannerItem[]로 변경
  width?: number | string;
  height?: number | string;
  autoSlideInterval?: number; // ms, 0이면 자동 슬라이드 안함
  showDots?: boolean;
}

const BannerSlide = ({
  banners,
  width = 605,
  height = 132,
  autoSlideInterval = 5000,
  showDots = true,
}: BannerSlideProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const autoSlideRef = useRef<NodeJS.Timeout>();

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const startAutoSlide = () => {
    if (autoSlideInterval > 0 && banners.length > 1) {
      if (autoSlideRef.current) {
        clearInterval(autoSlideRef.current);
      }
      autoSlideRef.current = setInterval(() => {
        goToNext();
      }, autoSlideInterval);
    }
  };

  useEffect(() => {
    startAutoSlide();

    return () => {
      if (autoSlideRef.current) {
        clearInterval(autoSlideRef.current);
      }
    };
  }, [autoSlideInterval, banners.length]);

  const containerStyle: CSSProperties = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
  };

  const slideContainerStyle: CSSProperties = {
    transform: `translateX(-${currentSlide * 100}%)`,
    transition: 'transform 0.3s ease',
  };

  return (
    <div className='banner-slide' style={containerStyle}>
      <div className='slide-container' style={slideContainerStyle}>
        {banners.map((banner, index) => (
          <div key={index} className='slide-item'>
            {banner.linkUrl ? (
              <a
                href={banner.linkUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='banner-link'
                // onClick={(e) => handleBannerClick(banner, e)}
              >
                <img
                  alt={`banner ${index + 1}`}
                  src={banner.imageUrl}
                  className='banner-image'
                />
              </a>
            ) : (
              <img
                alt={`banner ${index + 1}`}
                src={banner.imageUrl}
                className='banner-image'
              />
            )}
          </div>
        ))}
      </div>

      {showDots && banners.length > 1 && (
        <div className='slide-dots'>
          {banners.map((_, index) => (
            <button
              key={index}
              className={`slide-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* 네비게이션 버튼 (선택사항) */}
      {banners.length > 1 && (
        <>
          <button
            className='slide-nav prev'
            onClick={goToPrev}
            aria-label='Previous slide'
          >
            ‹
          </button>
          <button
            className='slide-nav next'
            onClick={goToNext}
            aria-label='Next slide'
          >
            ›
          </button>
        </>
      )}
    </div>
  );
};

export default BannerSlide;
