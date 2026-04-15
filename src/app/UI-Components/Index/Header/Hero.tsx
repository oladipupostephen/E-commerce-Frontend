"use client";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import { useRef, useState } from "react";
import type { Swiper as SwiperType } from "swiper";

export default function Hero() {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  return (
    <div className="px-[8%] lg:px-[12%] py-5">
      <div className="relative Hero flex items-center gap-5">
        {/* Navigation Buttons */}

        <Swiper
          slidesPerView={1}
          loop={true}
          effect="fade"
          speed={600}
          fadeEffect={{ crossFade: true }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          onSwiper={setSwiperInstance}
          modules={[Navigation, EffectFade, Autoplay]}
          className="h-full hero-swiper w-full">
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="hero-wrap relative w-full rounded-2xl overflow-hidden border border-gray-200 h-full flex flex-col lg:flex-row items-center justify-between bg-[url('/img2.jpeg')] bg-cover bg-center">
              <div className="w-full p-5 z-3 h-full flex justify-center items-start flex-col">
                <h1 className="merienda text-4xl leading-15 lg:leading-20 lg:text-[3.6rem] font-bold">
                  Xbox One Pro <br />{" "}
                  <span className="bg-[var(--prim-color)] px-2 rounded-2xl text-white">
                    Wireless
                  </span>{" "}
                  Controller{" "}
                </h1>
                <p className="w-[80%] my-3">Revolution Pro Controller</p>
                <Link href="/UI-Components/Shop">
                  <button className="px-5 py-3 rounded-full text-white font-bold mt-5 bg-[var(--prim-color)] hover:bg-white hover:text-[var(--prim-color)] transition-all duration-300 cursor-pointer ">
                    {" "}
                    Shop Now <i className="bi bi-cart3 ps-2"></i>
                  </button>
                </Link>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="hero-wrap relative w-full rounded-2xl overflow-hidden border border-gray-200 h-full flex flex-col lg:flex-row items-center justify-between bg-[url('/img2.jpeg')] bg-cover bg-center">
              <div className="w-full p-5 z-3 h-full flex justify-center items-start flex-col">
                <h1 className="merienda text-4xl leading-15 lg:leading-20 lg:text-[3.6rem] font-bold">
                  Bobovr Z4
                  <span className="bg-[var(--prim-color)] px-2 rounded-2xl text-white">
                    Virtual Reality
                  </span>{" "}
                  <br />
                  3D Glasses{" "}
                </h1>
                <p className="w-[80%] my-3">
                  Virtual Reality Through a new lens
                </p>
                <Link href="/UI-Components/Shop">
                  <button className="px-5 py-3 rounded-full text-white font-bold mt-5 bg-[var(--prim-color)] hover:bg-white hover:text-[var(--prim-color)] transition-all duration-300 cursor-pointer ">
                    {" "}
                    Shop Now <i className="bi bi-cart3 ps-2"></i>
                  </button>
                </Link>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="hero-wrap relative w-full rounded-2xl overflow-hidden border border-gray-200 h-full flex flex-col lg:flex-row items-center justify-between bg-[url('/img2.jpeg')] bg-cover bg-center">
              <div className="w-full p-5 z-3 h-full flex justify-center items-start flex-col">
                <h1 className="merienda text-4xl leading-15 lg:leading-20 lg:text-[3.6rem] font-bold">
                  Bobovr Z4 Virtual <br />{" "}
                  <span className="bg-[var(--prim-color)] px-2 rounded-2xl text-white">
                    Reality
                  </span>{" "}
                  3D Glasses{" "}
                </h1>
                <p className="w-[80%] my-3">
                  Virtual Reality Through a new lens
                </p>
                <Link href="/UI-Components/Shop">
                  <button className="px-5 py-3 rounded-full text-white font-bold mt-5 bg-[var(--prim-color)] hover:bg-white hover:text-[var(--prim-color)] transition-all duration-300 cursor-pointer ">
                    {" "}
                    Shop Now <i className="bi bi-cart3 ps-2"></i>
                  </button>
                </Link>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
}
