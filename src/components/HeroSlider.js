"use client";

import { useEffect, useState } from "react";

const slides = [
  "/images/banner1.jpg",
  "/images/banner2.jpg",
  "/images/banner3.jpg",
];

export default function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  // Automatic slider
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + slides.length) % slides.length
    );
  };

  return (
    <div className="absolute inset-0 overflow-hidden">

      {/* BACKGROUND IMAGES */}

      {slides.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            activeSlide === index
              ? "opacity-100 hero-slide-active"
              : "opacity-0"
          }`}
          style={{
            backgroundImage: `url('${image}')`,
          }}
        />
      ))}

      {/* SLIDER CONTROLS */}

      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">

        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="hero-arrow"
        >
          ‹
        </button>

        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={activeSlide === index ? "true" : undefined}
            className={`hero-dot ${
              activeSlide === index ? "hero-dot-active" : ""
            }`}
          />
        ))}

        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="hero-arrow"
        >
          ›
        </button>

      </div>

    </div>
  );
}