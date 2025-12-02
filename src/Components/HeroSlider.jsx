import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const HeroSlider = () => {
  const slides = [
    {
      id: 1,
      title: "Cozy Winter Wear for Pets",
      desc: "Keep your furry friend warm and stylish this winter!",
      img: "https://i.ibb.co/HThgykmf/image.png",
    },
    {
      id: 2,
      title: "Pet Grooming & Care",
      desc: "Ensure your pet stays healthy in the cold season.",
      img: "https://i.ibb.co/ZR7Y7N7y/image.png",
    },
    {
      id: 3,
      title: "Winter Adventures Await",
      desc: "Discover local winter-friendly pet services.",
      img: "https://i.ibb.co/3mYM4CcV/image.png",
    },
  ];

  return (
    <div className="w-full my-15  mx-auto  rounded-2xl overflow-hidden shadow-lg">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        className="mySwiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="h-[600px] flex items-center justify-center bg-cover bg-center text-white"
              style={{ backgroundImage: `url(${slide.img})` }}
            >
              <div className="bg-linear-to-r  from-blue-500 via-purple-500 to-pink-500 bg-opacity-50 p-6 rounded-lg text-center">
                <h2 className="text-3xl font-bold mb-2">{slide.title}</h2>
                <p className="text-lg">{slide.desc}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;
