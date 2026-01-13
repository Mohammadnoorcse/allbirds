"use client";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
// import required modules
import { Pagination } from "swiper/modules";
import arrival from "../../../../../public/image/arrival-1.webp";
import arrival2 from "../../../../../public/image/arrival-2.webp";
import arrival3 from "../../../../../public/image/arrival-3.webp";
import arrival4 from "../../../../../public/image/arrival-4.webp";
import arrival5 from "../../../../../public/image/arrival-5.webp";
import arrival6 from "../../../../../public/image/arrival-6.webp";

const Arrival = () => {
  return (
    <div className="p-2 mt-8">
      <Link
        href="/"
        className="text-xl font-medium uppercase border-b-2 italic"
      >
        New Arrivals
      </Link>

      <div className="mt-4">
        <Swiper
          spaceBetween={10}
          pagination={{ clickable: true }}
          modules={[Pagination]}
          className="mySwiper"
          breakpoints={{
            // Mobile (0px - 639px)
            0: {
              slidesPerView: 1.2,
            },

            // Small devices (640px+)
            640: {
              slidesPerView: 2,
            },

            // Tablets (768px+)
            768: {
              slidesPerView: 3,
            },

            // Desktop (1024px+)
            1024: {
              slidesPerView: 4,
            },
          }}
        >
          <SwiperSlide>
            <div className="w-full bg-white p-4 rounded-md">
              <Link href={`/product/${1}`}>
                <span className="py-1 px-3 bg-[#ECE9E2] rounded-md uppercase text-sm font-medium">
                  New
                </span>
                <div>
                  <Image src={arrival} alt="home" className="w-full h-full" />
                </div>
                <h2 className="font-sans text-xs font-medium tracking-wider uppercase md:truncate md:overflow-hidden md:text-sm md:text-ellipsis">
                  Men's Cruiser
                </h2>
                <p className="truncate text-xs tracking-wider text-ellipsis md:text-sm">
                  Verdant Green
                </p>
                <div className="w-full flex items-center justify-between mt-4">
                  <div className="w-[1.7rem] h-[1.7rem] border border-black rounded-full p-1">
                    <div className="w-full h-full border border-black rounded-full bg-[#DBD4C8]"></div>
                  </div>

                  <span className="font-sans text-sm font-medium tracking-wider uppercase">
                    $145
                  </span>
                </div>
              </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="w-full bg-white p-4 rounded-md">
              <Link href={`/product/${1}`}>
                <span className="py-1 px-3 bg-[#ECE9E2] rounded-md uppercase text-sm font-medium">
                  New
                </span>
                <div>
                  <Image src={arrival2} alt="home" className="w-full h-full" />
                </div>
                <h2 className="font-sans text-xs font-medium tracking-wider uppercase md:truncate md:overflow-hidden md:text-sm md:text-ellipsis">
                  Women's Tree Runner NZ
                </h2>
                <p className="truncate text-xs tracking-wider text-ellipsis md:text-sm">
                  Blizzard/Verdant Green
                </p>
                <div className="w-full flex items-center justify-between mt-4">
                  <div className="w-[1.7rem] h-[1.7rem] border border-black rounded-full p-1">
                    <div className="w-full h-full border border-black rounded-full bg-[#216A51]"></div>
                  </div>

                  <span className="font-sans text-sm font-medium tracking-wider uppercase">
                    $145
                  </span>
                </div>
              </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="w-full bg-white p-4 rounded-md">
              <Link href={`/product/${1}`}>
                <span className="py-1 px-3 bg-[#ECE9E2] rounded-md uppercase text-sm font-medium">
                  New
                </span>
                <div>
                  <Image src={arrival3} alt="home" className="w-full h-full" />
                </div>
                <h2 className="font-sans text-xs font-medium tracking-wider uppercase md:truncate md:overflow-hidden md:text-sm md:text-ellipsis">
                  Women's Varsity Strap
                </h2>
                <p className="truncate text-xs tracking-wider text-ellipsis md:text-sm">
                  Multi
                </p>
                <div className="w-full flex items-center justify-between mt-4">
                  <div className="w-[1.7rem] h-[1.7rem] border border-black rounded-full p-1">
                    <div className="w-full h-full border border-black rounded-full bg-[#E0E2DC]"></div>
                  </div>

                  <span className="font-sans text-sm font-medium tracking-wider uppercase">
                    $145
                  </span>
                </div>
              </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="w-full bg-white p-4 rounded-md">
              <Link href={`/product/${1}`}>
                <span className="py-1 px-3 bg-[#ECE9E2] rounded-md uppercase text-sm font-medium">
                  New
                </span>
                <div>
                  <Image src={arrival4} alt="home" className="w-full h-full" />
                </div>
                <h2 className="font-sans text-xs font-medium tracking-wider uppercase md:truncate md:overflow-hidden md:text-sm md:text-ellipsis">
                  Men's Varsity Cruiser
                </h2>
                <p className="truncate text-xs tracking-wider text-ellipsis md:text-sm">
                  Mushroom
                </p>
                <div className="w-full flex items-center justify-between mt-4">
                  <div className="w-[1.7rem] h-[1.7rem] border border-black rounded-full p-1">
                    <div className="w-full h-full border border-black rounded-full bg-amber-200"></div>
                  </div>

                  <span className="font-sans text-sm font-medium tracking-wider uppercase">
                    $145
                  </span>
                </div>
              </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="w-full bg-white p-4 rounded-md">
              <Link href={`/product/${1}`}>
                <span className="py-1 px-3 bg-[#ECE9E2] rounded-md uppercase text-sm font-medium">
                  New
                </span>
                <div>
                  <Image src={arrival5} alt="home" className="w-full h-full" />
                </div>
                <h2 className="font-sans text-xs font-medium tracking-wider uppercase md:truncate md:overflow-hidden md:text-sm md:text-ellipsis">
                  Women's Varsity Strap
                </h2>
                <p className="truncate text-xs tracking-wider text-ellipsis md:text-sm">
                  Multi
                </p>
                <div className="w-full flex items-center justify-between mt-4">
                  <div className="w-[1.7rem] h-[1.7rem] border border-black rounded-full p-1">
                    <div className="w-full h-full border border-black rounded-full bg-[#E1D9C7]"></div>
                  </div>

                  <span className="font-sans text-sm font-medium tracking-wider uppercase">
                    $145
                  </span>
                </div>
              </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="w-full bg-white p-4 rounded-md">
              <Link href={`/product/${1}`}>
                <span className="py-1 px-3 bg-[#ECE9E2] rounded-md uppercase text-sm font-medium">
                  New
                </span>
                <div>
                  <Image src={arrival6} alt="home" className="w-full h-full" />
                </div>
                <h2 className="font-sans text-xs font-medium tracking-wider uppercase md:truncate md:overflow-hidden md:text-sm md:text-ellipsis">
                  Men's Trail Runners
                </h2>
                <p className="truncate text-xs tracking-wider text-ellipsis md:text-sm">
                  Deep Red
                </p>
                <div className="w-full flex items-center justify-between mt-4">
                  <div className="w-[1.7rem] h-[1.7rem] border border-black rounded-full p-1">
                    <div className="w-full h-full border border-black rounded-full bg-red-600"></div>
                  </div>

                  <span className="font-sans text-sm font-medium tracking-wider uppercase">
                    $145
                  </span>
                </div>
              </Link>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default Arrival;
