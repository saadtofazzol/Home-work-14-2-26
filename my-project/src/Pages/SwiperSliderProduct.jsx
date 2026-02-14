import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';



// import required modules
import { Navigation } from 'swiper/modules';

export default function SwiperSliderProduct() {
  return (
    <>
      <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
        <SwiperSlide><img src="https://www.aarong.com/_next/image?url=https%3A%2F%2Fmcprod.aarong.com%2Fmedia%2Fmageplaza%2Fbannerslider%2Fbanner%2Fimage%2Fd%2F-%2Fd-2-kids-eid1-mb-05-02-2026-sm.jpg&w=1920&q=75" alt="" /></SwiperSlide>
        
        
        <SwiperSlide><img src="https://www.aarong.com/_next/image?url=https%3A%2F%2Fmcprod.aarong.com%2Fmedia%2Fcatalog%2Fcategory%2FD-CLP-Microsite-EID-1-29-01-2026-SM.png&w=1920&q=75" alt="" /></SwiperSlide>
      </Swiper>
    </>
  );
}
