import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import { Pagination, Autoplay } from 'swiper/modules'





function Card({ items }) {
  return (
    <Swiper
      spaceBetween={20}
      slidesPerView={1}
      loop={true} // Infinite loop
      autoplay={{
        delay: 2000, // 2 seconds per slide
        disableOnInteraction: false, // keep autoplay after user interaction
      }}
      pagination={{ clickable: true }}
      modules={[Pagination, Autoplay]} // Use Autoplay module
      className="mySwiper w-full p-4"
    >
      
      {items.map((item, index) => (
        <SwiperSlide key={index} className="flex justify-center items-center">
          <div className="card bg-blend-hue shadow-lg rounded-lg p-4 flex justify-center items-center">
            <img
              src={item.img}
              alt={item.name || 'image'}
              className="w-48 h-48 object-contain rounded-xl"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

export default Card
