"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import { FreeMode, Navigation, Thumbs } from "swiper/modules";

import arrival1 from "../../../../../public/image/arrival-1.webp";
import arrival2 from "../../../../../public/image/arrival-2.webp";
import arrival3 from "../../../../../public/image/arrival-3.webp";
import arrival4 from "../../../../../public/image/arrival-4.webp";
import arrival5 from "../../../../../public/image/arrival-5.webp";
import arrival6 from "../../../../../public/image/arrival-6.webp";

const images = [
  arrival1,
  arrival2,
  arrival3,
  arrival4,
  arrival5,
  arrival6,
  arrival6,
  arrival6,
];

const Imagegallery = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div className="w-full max-w-6xl mx-auto px-4">
      {/* ================= MAIN IMAGE ================= */}
      <div className="relative rounded-3xl overflow-hidden bg-white/30 backdrop-blur-xl shadow-2xl border border-white/40">
        <Swiper
          loop
          spaceBetween={10}
          navigation
          thumbs={{
            swiper:
              thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
          }}
          modules={[FreeMode, Navigation, Thumbs]}
          className="rounded-3xl custom-swiper-nav"
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="group relative">
                <Image
                  src={img}
                  alt={`product-${index}`}
                  width={1200}
                  height={600}
                  priority={index === 0}
                  className="w-full h-[260px] md:h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Zoom Icon */}
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition">
                  <div className="bg-white/90 p-3 rounded-full shadow-lg text-lg">
                    🔍
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* ================= THUMBNAILS ================= */}
      <div className="mt-6 bg-white/40 backdrop-blur-lg p-4 rounded-2xl shadow-lg border border-white/30">
        <Swiper
          onSwiper={setThumbsSwiper}
          loop
          spaceBetween={14}
          freeMode
          watchSlidesProgress
          modules={[FreeMode, Thumbs]}
          breakpoints={{
            0: { slidesPerView: 3 },
            640: { slidesPerView: 4 },
            1024: { slidesPerView: 6 },
          }}
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="relative group">
                <Image
                  src={img}
                  alt={`thumb-${index}`}
                  width={200}
                  height={120}
                  className="h-20 w-full object-cover rounded-xl cursor-pointer ring-2 ring-transparent group-hover:ring-black transition"
                />

                {/* Active Glow */}
                <div className="absolute inset-0 rounded-xl group-hover:shadow-[0_0_20px_rgba(0,0,0,0.4)] transition" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Imagegallery;
