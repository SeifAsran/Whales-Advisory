import React from 'react';
import './SectorsSlider.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';

const sectors = [
  'Textile',
  'Food and Beverages / FMCG',
  'Telecommunications',
  'Shipping and Maritime',
  'Insurance',
  'Fintech',
  'Content Creation and Social Media',
  'Real Estate and Construction',
  'Pharmaceuticals and Medical Sector',
  'Automotive Dealerships',
  'Manufacturing',
  'Minerals and Metals',
];

const SectorsSlider = () => {
  return (
    <section className="sectors-section">
      <div className="container">
        <p className="sectors-eyebrow">SECTORS WE SERVE</p>

        <Swiper
          modules={[Autoplay]}
          loop
          speed={6500}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          spaceBetween={16}
          breakpoints={{
            0: { slidesPerView: 1.2 },
            576: { slidesPerView: 2.2 },
            768: { slidesPerView: 3.2 },
            992: { slidesPerView: 5 },
          }}
        >
          {sectors.map((name) => (
            <SwiperSlide key={name}>
              <div className="sector-card">
                <span className="sector-name">{name}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default SectorsSlider;
