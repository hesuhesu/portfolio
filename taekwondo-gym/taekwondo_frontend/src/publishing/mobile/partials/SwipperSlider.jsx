import { Swiper, SwiperSlide } from 'swiper/react';
// import 'swiper/swiper-bundle.min.css';
import 'swiper/css';

function SwipperSlider() {
  return (
    <>
     <style>{`
        .swiper, .swiper-slide { border: none !important; }
      `}</style>
      <div className="mobil_home_slider_main">
        <Swiper
          spaceBetween={50}
          slidesPerView="auto"
          onSlideChange={() => console.log('slide change')}
          onSwiper={(swiper) => console.log(swiper)}
        >
          <SwiperSlide className="swiper_slider_li">
            <div className="popup_social_group_img">
              <img
                alt=""
                src={`${import.meta.env.VITE_URL_PATH}/assets/images/popup_social_img1.png`}
              />
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper_slider_li">
            <div className="popup_social_group_img">
              <img
                alt=""
                src={`${import.meta.env.VITE_URL_PATH}/assets/images/popup_social_img2.png`}
              />
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper_slider_li">
            <div className="popup_social_group_img">
              <img
                alt=""
                src={`${import.meta.env.VITE_URL_PATH}/assets/images/popup_social_img2.png`}
              />
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper_slider_li">
            <div className="popup_social_group_img">
              <img
                alt=""
                src={`${import.meta.env.VITE_URL_PATH}/assets/images/popup_social_img2.png`}
              />
            </div>
          </SwiperSlide> 
        </Swiper>
      </div>
    </>
  );
}

export default SwipperSlider;
