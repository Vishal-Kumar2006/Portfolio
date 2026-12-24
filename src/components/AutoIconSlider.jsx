import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "./AutoIconSlider.css";

export default function AutoIconSlider({ arr, title }) {
  return (
    <div className="auto-icon-slider">
      <h3 className="slider-title">{title}</h3>

      <Swiper
        spaceBetween={15}
        slidesPerView={2}
        loop={arr.length > 2}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          480: {
            slidesPerView: 2,
          },
        }}
        modules={[Autoplay]}
        className="skill-swiper">
        {arr.map((val) => (
          <SwiperSlide key={val.name}>
            <div className="skill-slide">
              <div className="skill-icon">{val.logo}</div>
              <p className="skill-name">{val.name}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
