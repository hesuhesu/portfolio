import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../../../login.css';
function MobileHomeSlider() {
  useEffect(() => {
    const carouselEl = document.querySelector('#mobileHomeSlider');
    if (carouselEl && window.bootstrap) {
      new window.bootstrap.Carousel(carouselEl);
    }
  }, []);

  return (
    <div className='mobil_home_slider_main'>
      <div
        id="mobileHomeSlider"
        className="carousel slide mobil_home_slider"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div className="mobil_home_slider_box">
              <div className="mobil_home_slider_box_top">
                <p>현재 태권도 1단 22급 입니다.</p>
              </div>
              <div className="mobil_home_slider_box_middle">
                <div className="dotted_line"> </div>
              </div>
              <div className="mobil_home_slider_box_bottom">
                <p>
                  6급 승급일까지 <span>D-25</span>
                </p>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="mobil_home_slider_box">
              <div className="mobil_home_slider_box_top">
                <p>입관을 축하해요</p>
              </div>
              <div className="mobil_home_slider_box_middle">
                <div className="dotted_line"> </div>
              </div>
              <div className="mobil_home_slider_box_bottom">
                <p>
                  9급 승급일까지 <span>D-25</span>
                </p>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="mobil_home_slider_box">
              <div className="mobil_home_slider_box_top">
                <p>승급 심사 합격하면</p>
              </div>
              <div className="mobil_home_slider_box_middle">
                <div className="dotted_line"> </div>
              </div>
              <div className="mobil_home_slider_box_bottom">
                <p>태권 레벨이 7급으로! </p>
              </div>
            </div>
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#mobileHomeSlider"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#mobileHomeSlider"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
        </button>
      </div>
    </div>
  );
}

export default MobileHomeSlider;
