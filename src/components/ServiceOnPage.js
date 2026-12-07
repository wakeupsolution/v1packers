"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {handleSubmit} from "../app/lib/handleSubmit";
const areas = [
  "Medavakkam",
  "Sholinganallur",
  "Mambakkam",
  "Madipakkam",
  "Pallikaranai",
  "Navalur",
  "Perumbakkam",
  "Sithalapakkam",
  "Vengaivasal",
  "Sembakkam",
  "Rajakilpakkam",
  "Selaiyur",
  "Tambaram",
  "Chitlapakkam",
  "Kovilambakkam",
  "Keelkattalai",
  "Nanmangalam",
  "Nanganallur",
  "Velachery",
  "Thoraipakkam",
  "Karapakkam",
  "Perungudi",
  "Chromepet",
  "Pallavaram",
  "East Tambaram",
  "Puzhuthivakkam",
  "Ullagaram",
  "Thiruvallur",
  "Pondicherry",
  "Coimbatore",
];

// One image for each service
const serviceImages = {
  "packers-and-movers": "/images/service-house.jpg",
  "office-relocation": "/images/service-office.jpg",
  "packing-services": "/images/service-packing.jpg",
  "domestic-packers-and-movers": "/images/service-domestic.jpg",
  "bike-transport": "/images/service-bike.jpg",
  "car-transport": "/images/service-car.jpg",
};

const slugify = (value) =>
  value.toLowerCase().trim().replace(/\s+/g, "-");

export default function ServiceOnPage({
  service,
  location = "Medavakkam",
}) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    from: location,
    to: "",
    date: "",
    message: "",
  });

  // Automatically update Moving From when URL location changes
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      from: location,
    }));
  }, [location]);

  // Replace default location throughout service content
  const replaceLocation = (text = "") => {
    if (typeof text !== "string") return text;

    return text.replace(/Medavakkam/gi, location);
  };

  // Form input handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // WhatsApp form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `
Hello V1 Packers & Movers Chennai,

I would like to enquire about ${replaceLocation(service.name)}.

Name: ${formData.name}
Mobile Number: ${formData.phone}
Email: ${formData.email}
Moving From: ${formData.from}
Moving To: ${formData.to}
Moving Date: ${formData.date}
Requirements: ${formData.message}

Location Page: ${location}

Thank you.
    `;

    const whatsappURL = `https://wa.me/7871995823?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank");
  };

  // Service validation
  if (!service) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-semibold text-[#082D52]">
          Service information not found.
        </p>
      </div>
    );
  }

  const serviceImage = serviceImages[service.slug];

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-4 py-4 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#F37405] focus:ring-2 focus:ring-orange-100";

  return (
    <main className="bg-white">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="bg-[#F4F8FC] py-14 md:py-20">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">

          {/* LEFT CONTENT */}

          <div>
            <span className="mb-5 inline-block text-sm font-bold uppercase tracking-wide text-[#F37405]">
              V1 PACKERS & MOVERS CHENNAI
            </span>

            <h1 className="mb-6 text-3xl font-extrabold leading-tight text-[#082D52] sm:text-4xl lg:text-[50px]">
              {replaceLocation(service.h1)}
            </h1>

            <h2 className="mb-5 text-xl font-bold leading-snug text-[#082D52] md:text-2xl">
              {replaceLocation(service.h2)}
            </h2>

            <p className="mb-7 text-base leading-8 text-gray-600 md:text-lg">
              {replaceLocation(service.intro)}
            </p>

            {/* SERVICE FEATURES */}

            {service.features?.length > 0 && (
              <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {service.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 text-[#082D52]"
                  >
                    <span className="text-xl font-bold text-[#F37405]">
                      ✓
                    </span>

                    <span className="font-semibold">
                      {replaceLocation(feature)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* BUTTONS */}

            <div className="flex flex-wrap gap-4">
              <a
                href="tel:7200002310"
                className="rounded-lg bg-[#F37405] px-7 py-4 font-bold text-white shadow-lg transition hover:bg-[#d95e00]"
              >
                Call Now: 72000 02310
              </a>

              <a
                href="https://wa.me/919444414331"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border-2 border-[#082D52] px-7 py-4 font-bold text-[#082D52] transition hover:bg-[#082D52] hover:text-white"
              >
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* RIGHT ENQUIRY FORM */}

          <div className="rounded-2xl bg-white p-6 shadow-xl md:p-9">
            <h2 className="mb-2 text-2xl font-extrabold text-[#082D52] md:text-3xl">
              Get a Free Moving Quote
            </h2>

            <p className="mb-7 text-gray-500">
              Share your requirements. Our team will contact you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">

              <input
                type="text"
                name="name"
                placeholder="Full Name *"
                value={formData.name}
                onChange={handleChange}
                className={inputClass}
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Mobile Number *"
                value={formData.phone}
                onChange={handleChange}
                className={inputClass}
                pattern="[0-9+\-\s]{10,15}"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
              />

              {/* MOVING FROM AND TO */}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="from"
                  placeholder="Moving From *"
                  value={formData.from}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />

                <input
                  type="text"
                  name="to"
                  placeholder="Moving To *"
                  value={formData.to}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className={inputClass}
              />

              <textarea
                name="message"
                placeholder="Additional Requirements"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className={`${inputClass} resize-none`}
              />

              <button
                type="submit"
                className="w-full rounded-lg bg-[#F37405] px-6 py-4 text-lg font-bold text-white shadow-md transition hover:bg-[#d95e00]"
              >
                Submit Enquiry →
              </button>

              <p className="text-center text-xs text-gray-400">
                Your enquiry will open directly in WhatsApp.
              </p>

            </form>
          </div>

        </div>
      </section>

      {/* =====================================================
          ONE SERVICE IMAGE SECTION
      ===================================================== */}

      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">

          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">

            {/* IMAGE */}

            <div className="overflow-hidden rounded-2xl shadow-lg">
              {serviceImage ? (
                <img
                  src={serviceImage}
                  alt={`${service.name} in ${location}`}
                  className="h-[300px] w-full object-cover transition duration-500 hover:scale-105 md:h-[400px]"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-[300px] items-center justify-center bg-gray-100 text-gray-500 md:h-[400px]">
                  Service image not available.
                </div>
              )}
            </div>

            {/* CONTENT */}

            <div>
              <span className="mb-3 inline-block font-bold uppercase tracking-wider text-[#F37405]">
                OUR SERVICE
              </span>

              <h2 className="mb-5 text-3xl font-extrabold text-[#082D52] md:text-4xl">
                {replaceLocation(service.name)} in {location}
              </h2>

              <p className="leading-8 text-gray-600">
                V1 Packers & Movers offers reliable{" "}
                {replaceLocation(service.name).toLowerCase()} in {location}.
                Our team focuses on careful handling, organized planning
                and dependable moving support.
              </p>

              <a
                href="tel:7200002310"
                className="mt-6 inline-block rounded-lg bg-[#F37405] px-7 py-4 font-bold text-white transition hover:bg-[#d95e00]"
              >
                Contact Us
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* =====================================================
          SERVICE CONTENT
      ===================================================== */}

      {service.content?.length > 0 && (
        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-[1200px] px-5 md:px-8">

            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="mb-3 inline-block font-bold uppercase tracking-wider text-[#F37405]">
                OUR SERVICES
              </span>

              <h2 className="mb-5 text-3xl font-extrabold text-[#082D52] md:text-4xl">
                {replaceLocation(service.name)} in {location}
              </h2>

              <p className="leading-8 text-gray-600">
                Choose V1 Packers & Movers for dependable{" "}
                {replaceLocation(service.name).toLowerCase()} in {location}.
                We focus on careful handling, organized planning and reliable
                moving support.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {service.content.map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-gray-100 bg-white p-7 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-orange-50 text-2xl font-bold text-[#F37405]">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-[#082D52]">
                    {replaceLocation(item.title)}
                  </h3>

                  <p className="leading-7 text-gray-600">
                    {replaceLocation(item.description)}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* =====================================================
          WHY CHOOSE US
      ===================================================== */}

      <section className="bg-[#082D52] py-16 text-white md:py-20">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">

          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="mb-3 inline-block font-bold uppercase tracking-wider text-[#F58A24]">
              WHY CHOOSE US
            </span>

            <h2 className="mb-5 text-3xl font-extrabold md:text-4xl">
              Your Trusted Moving Partner in {location}
            </h2>

            <p className="leading-8 text-gray-200">
              V1 Packers & Movers provides professional moving assistance
              with a focus on safety, careful handling and customer
              satisfaction in {location}.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Experienced Team",
                description:
                  "Our team handles your moving requirements with care and proper coordination.",
              },
              {
                title: "Safe Packing",
                description:
                  "We focus on suitable packing methods to protect your belongings during transit.",
              },
              {
                title: "Reliable Service",
                description:
                  "Organized moving support designed around your requirements and schedule.",
              },
              {
                title: "Customer Support",
                description:
                  "Our team assists you throughout the moving process.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-white/10 bg-white/10 p-7 transition hover:bg-white/15"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#F37405] text-xl font-bold">
                  ✓
                </div>

                <h3 className="mb-3 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="leading-7 text-gray-200">
                  {replaceLocation(item.description)}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =====================================================
          FAQ SECTION
      ===================================================== */}

      {service.faqs?.length > 0 && (
        <section className="bg-[#F7F9FC] py-16 md:py-20">
          <div className="mx-auto max-w-[950px] px-5 md:px-8">

            <div className="mb-10 text-center">
              <span className="mb-3 inline-block font-bold uppercase tracking-wider text-[#F37405]">
                FAQ
              </span>

              <h2 className="text-3xl font-extrabold text-[#082D52] md:text-4xl">
                Frequently Asked Questions
              </h2>

              <p className="mt-4 text-gray-600">
                Common questions about{" "}
                {replaceLocation(service.name).toLowerCase()} in {location}.
              </p>
            </div>

            <div className="space-y-4">
              {service.faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#082D52] marker:hidden">
                    <span>{replaceLocation(faq.question)}</span>

                    <span className="text-2xl text-[#F37405] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <p className="mt-4 border-t border-gray-100 pt-4 leading-7 text-gray-600">
                    {replaceLocation(faq.answer)}
                  </p>
                </details>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* =====================================================
          SERVICE AREAS
      ===================================================== */}

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">

          <div className="mb-10 text-center">
            <span className="mb-3 inline-block font-bold uppercase tracking-wider text-[#F37405]">
              OUR SERVICE LOCATIONS
            </span>

            <h2 className="text-3xl font-extrabold text-[#082D52] md:text-4xl">
              {replaceLocation(service.name)} Across Multiple Locations
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-8 text-gray-600">
              Explore our {replaceLocation(service.name).toLowerCase()} pages
              for different locations. Select your area to learn more about
              our services.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {areas.map((area, index) => {
              const href = `/${service.slug}-in-${slugify(area)}`;

              return (
                <Link
                  key={index}
                  href={href}
                  className={`rounded-lg border px-4 py-4 text-center text-sm font-semibold transition ${
                    area.toLowerCase() === location.toLowerCase()
                      ? "border-[#F37405] bg-orange-50 text-[#F37405]"
                      : "border-gray-200 text-[#082D52] hover:border-[#F37405] hover:bg-orange-50 hover:text-[#F37405]"
                  }`}
                >
                  {area}
                </Link>
              );
            })}
          </div>

        </div>
      </section>

      {/* =====================================================
          BOTTOM CTA
      ===================================================== */}

      <section className="bg-[#F4F8FC] py-14">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 px-5 text-center md:flex-row md:px-8 md:text-left">

          <div>
            <h2 className="mb-3 text-2xl font-extrabold text-[#082D52] md:text-3xl">
              Planning Your Move in {location}?
            </h2>

            <p className="text-gray-600">
              Contact V1 Packers & Movers for a free moving quote.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="tel:7200002310"
              className="rounded-lg bg-[#F37405] px-7 py-4 font-bold text-white transition hover:bg-[#d95e00]"
            >
              Call Now
            </a>

            <a
              href="https://wa.me/919444414331"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-[#082D52] px-7 py-4 font-bold text-white transition hover:bg-[#061F38]"
            >
              WhatsApp
            </a>
          </div>

        </div>
      </section>

    </main>
  );
}