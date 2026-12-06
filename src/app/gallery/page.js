"use client";

import { useState } from "react";
import Link from "next/link";

const galleryImages = [
  "/gallery/gallery (1).jpeg",
  "/gallery/gallery (2).jpeg",
  "/gallery/gallery (3).jpeg",
  "/gallery/gallery (4).jpeg",
  "/gallery/gallery (5).jpeg",
  "/gallery/gallery (6).jpeg",
  "/gallery/gallery (7).jpeg",
  "/gallery/gallery (8).jpeg",
  "/gallery/gallery (9).jpeg",
  "/gallery/gallery (10).jpeg",
  "/gallery/gallery (11).jpeg",
  "/gallery/gallery (12).jpeg",
  "/gallery/gallery (13).jpeg",
  "/gallery/gallery (14).jpeg",
  "/gallery/gallery (15).jpeg",
  "/gallery/gallery (16).jpeg",


];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <main className="bg-white">

      {/* HERO SECTION */}
   <section className="relative min-h-[420px] md:min-h-[480px] flex items-center overflow-hidden">

        {/* BACKGROUND IMAGE */}

        <div
          className="absolute inset-0 bg-cover bg-center services-hero-image"
          style={{
            backgroundImage: "url('/images/alterimage.jpg')",
          }}
        />

        {/* OVERLAY */}

        <div className="absolute inset-0 bg-gradient-to-r from-[#061F38]/95 via-[#082D52]/85 to-[#082D52]/55" />

        {/* DECORATIONS */}

        <div className="absolute -right-32 -top-32 w-96 h-96 border border-white/10 rounded-full"></div>

        <div className="absolute -right-16 -top-16 w-72 h-72 border border-white/10 rounded-full"></div>


        {/* CONTENT */}

        <div className="relative z-10 max-w-[1300px] mx-auto w-full px-6 lg:px-8 py-24">

          <div className="max-w-3xl">

            {/* BREADCRUMB */}

            <div className="flex items-center gap-3 text-sm text-white/65 mb-7">

              <Link
                href="/"
                className="hover:text-[#F58A24] transition"
              >
                Home
              </Link>

              <span>/</span>

              <span className="text-[#F58A24] font-semibold">
                Services
              </span>

            </div>
            </div>

    {/* Label */}
    <div className="inline-flex items-center gap-4 bg-white/10 border border-white/20 rounded-full px-5 py-3 ">

      <span className="w-2 h-2 bg-[#F37405] rounded-full" />

      <span className="text-white text-xs font-bold tracking-[2px]">
        OUR WORK & EXPERIENCES
      </span>

    </div>

    {/* Heading */}
    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-[-2px] mt-7">

      Moving Moments.
      <br />

      <span className="text-[#F58A24]">
        Every Move, Every Memory.
      </span>

    </h1>

    {/* Description */}
    <p  className="text-white/75 text-base md:text-lg leading-8 mt-6 max-w-2xl">

      Explore our packing, household shifting, office relocation
      and transportation projects. Discover how V1 Packers & Movers
      Chennai makes every move simple and stress-free.

    </p>

    {/* Buttons */}
    <div className="flex flex-wrap gap-4 mt-9">

      {/* Primary Button */}
      <Link
        href="#gallery"
         className="service-primary-btn"
      >
        Explore Gallery

        <span className="text-xl">→</span>
      </Link>

      {/* Secondary Button */}
      <Link
        href="/contact"
        className="service-outline-btn"
      >
        Get Free Quote
      </Link>

    </div>

  </div>

</section>
      {/* GALLERY SECTION */}
      <section id="gallery" className="py-20 md:py-24 px-6 scroll-mt-20">

        <div className="max-w-[1300px] mx-auto">

          {/* Gallery Heading */}
          <div className="text-center mb-12">

            <span className="text-[#F37405] text-xs font-bold tracking-[3px]">
              OUR RECENT PROJECTS
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold text-[#082D52] mt-4">
              Moving Moments
            </h2>

            <p className="text-gray-500 max-w-2xl mx-auto mt-5 leading-8">
              A glimpse of our packing, relocation and transportation
              work completed with care and professionalism.
            </p>

          </div>

          {/* IMAGE GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {galleryImages.map((image, index) => (

              <div
                key={index}
                onClick={() => setSelectedImage(image)}
                className="group relative h-[280px] md:h-[320px] overflow-hidden rounded-xl cursor-pointer bg-gray-100"
              >

                <img
                  src={image}
                  alt={`V1 Packers and Movers project ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* IMAGE PREVIEW MODAL */}
      {selectedImage && (

        <div
          className="fixed inset-0 z-[999] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >

          {/* Close Button */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white text-4xl hover:text-[#F37405] transition"
            aria-label="Close image preview"
          >
            &times;
          </button>

          {/* Preview Image */}
          <img
            src={selectedImage}
            alt="Gallery preview"
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />

        </div>

      )}

      {/* BOTTOM CTA */}
      <section className="bg-[#082D52] py-16 px-6">

        <div className="max-w-[1100px] mx-auto text-center">

          <span className="text-[#F58A24] text-xs font-bold tracking-[3px]">
            PLAN YOUR NEXT MOVE
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-5">
            Ready for a Hassle-Free Move?
          </h2>

          <p className="text-white/65 mt-5 max-w-2xl mx-auto leading-8">
            Let V1 Packers & Movers Chennai handle your relocation
            with professional packing and reliable moving services.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-8">

            <Link
              href="/contact"
              className="bg-[#F37405] hover:bg-[#F58A24] text-white px-8 py-4 rounded-md font-bold transition-all duration-300 hover:-translate-y-1"
            >
              Get Free Quote
            </Link>

            <a
              href="tel:7200002310"
              className="border border-white/40 hover:border-white text-white px-8 py-4 rounded-md font-bold transition-all duration-300 hover:bg-white/10"
            >
              Call: 72000 02310
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}