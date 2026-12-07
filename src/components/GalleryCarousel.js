"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function GalleryCarousel({ gallery = [] }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="section-padding bg-white overflow-hidden">

      <div className="container-main">

        {/* HEADER */}

        <div className="text-center mb-14">

          <span className="section-tag">
            OUR GALLERY
          </span>

          <h2 className="section-title mt-4">
            Our Moving Activities
          </h2>

          <p className="section-description mt-4">
            Explore our packing, transportation and relocation activities.
          </p>

        </div>


        {/* SLIDER */}

        <div className="relative gallery-slider">
          {mounted ? (
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              spaceBetween={20}
              slidesPerView={1}
              loop={gallery.length > 3}
              speed={800}

              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}

              navigation={{
                nextEl: ".gallery-next",
                prevEl: ".gallery-prev",
              }}

              pagination={{
                clickable: true,
                el: ".gallery-pagination",
              }}

              breakpoints={{
                480: {
                  slidesPerView: 2,
                  spaceBetween: 15,
                },
                768: {
                  slidesPerView: 3,
                  spaceBetween: 20,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 25,
                },
              }}

              className="gallery-swiper"
            >
              {gallery.map((image, index) => (
                <SwiperSlide key={index}>
                  <div className="relative h-56 sm:h-64 md:h-72 overflow-hidden rounded-2xl group bg-gray-100">
                    <img
                      src={image}
                      alt={`V1 Packers and Movers gallery ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#082D52]/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {gallery.slice(0, 3).map((image, index) => (
                <div
                  key={index}
                  className="relative h-56 sm:h-64 md:h-72 overflow-hidden rounded-2xl bg-gray-100"
                >
                  <img
                    src={image}
                    alt={`V1 Packers and Movers gallery ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}


          {/* PREVIOUS */}

          <button
            type="button"
            className="gallery-prev absolute left-0 md:-left-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-white shadow-lg rounded-full flex items-center justify-center text-[#082D52] hover:bg-[#F37405] hover:text-white transition cursor-pointer"
            aria-label="Previous image"
          >
            ❮
          </button>


          {/* NEXT */}

          <button
            type="button"
            className="gallery-next absolute right-0 md:-right-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-white shadow-lg rounded-full flex items-center justify-center text-[#082D52] hover:bg-[#F37405] hover:text-white transition cursor-pointer"
            aria-label="Next image"
          >
            ❯
          </button>


          {/* DOTS */}

          <div className="gallery-pagination flex justify-center items-center gap-2 mt-5"></div>

        </div>


        {/* VIEW GALLERY */}

        <div className="text-center mt-10">

          <Link
            href="/gallery"
            className="inline-block bg-[#082D52] text-white px-9 py-4 rounded-full font-bold hover:bg-[#F37405] transition"
          >
            View Full Gallery →
          </Link>

        </div>

      </div>

    </section>
  );
}