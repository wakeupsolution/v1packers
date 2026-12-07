"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/* =========================================
   SERVICES DATA
========================================= */

const services = [
  {
    number: "01",
    label: "RESIDENTIAL RELOCATION",
    title: "House Shifting",
    highlight: "Stress-Free Home Relocation",
    description:
      "Make your home relocation simple with professional packing, careful furniture handling, organized loading and dependable transportation. We focus on protecting your belongings throughout the moving process.",
    image: "/images/service-house.jpg",
    imageAlt: "Professional house shifting and household relocation",
    features: [
      "Household Packing",
      "Furniture Handling",
      "Loading & Unloading",
      "Safe Transportation",
    ],
  },
  {
    number: "02",
    label: "COMMERCIAL RELOCATION",
    title: "Office Relocation",
    highlight: "Move Your Business With Confidence",
    description:
      "Relocating your workplace requires proper planning and coordination. We provide organized office moving solutions for furniture, workstations, computers, documents and other business equipment.",
    image: "/images/service-office.jpg",
    imageAlt: "Professional office relocation services",
    features: [
      "Office Furniture Moving",
      "Computer & Equipment Packing",
      "Document Handling",
      "Organized Transportation",
    ],
  },
  {
    number: "03",
    label: "PROFESSIONAL PACKING",
    title: "Packing Services",
    highlight: "Protecting What Matters Most",
    description:
      "Proper packing plays an important role in every relocation. Our packing solutions focus on protecting household goods, furniture, electronics and other valuable belongings during transportation.",
    image: "/images/service-packing.jpg",
    imageAlt: "Professional household packing services",
    features: [
      "Furniture Packing",
      "Fragile Item Packing",
      "Carton Box Packing",
      "Protective Wrapping",
    ],
  },
  {
    number: "04",
    label: "INTERCITY RELOCATION",
    title: "Domestic Moving",
    highlight: "Moving Across Cities With Ease",
    description:
      "Planning an interstate move? We provide domestic relocation solutions for families and businesses, helping coordinate packing, transportation and delivery between different cities.",
    image: "/images/service-domestic.jpg",
    imageAlt: "Domestic moving and truck transportation",
    features: [
      "Intercity Relocation",
      "Interstate Moving",
      "Household Transportation",
      "Delivery Coordination",
    ],
  },
  {
    number: "05",
    label: "TWO-WHEELER RELOCATION",
    title: "Bike Transportation",
    highlight: "Your Bike, Handled With Care",
    description:
      "Transporting a motorcycle requires appropriate preparation and careful handling. Our bike transportation service focuses on protective packing and organized vehicle transportation.",
    image: "/images/service-bike.jpg",
    imageAlt: "Motorcycle packing and transportation",
    features: [
      "Bike Packing",
      "Protective Wrapping",
      "Vehicle Loading",
      "Transportation Support",
    ],
  },
  {
    number: "06",
    label: "FOUR-WHEELER RELOCATION",
    title: "Car Transportation",
    highlight: "Reliable Car Moving Solutions",
    description:
      "Relocating your car to another city requires proper transportation arrangements. We help coordinate car transportation solutions with attention to vehicle handling and delivery requirements.",
    image: "/images/service-car.jpg",
    imageAlt: "Professional car transportation services",
    features: [
      "Car Transportation",
      "Vehicle Handling",
      "Intercity Relocation",
      "Delivery Coordination",
    ],
  },
  {
  number: "07",
  label: "SHARED CARGO SHIPPING",
  title: "Groupage Shipping Services",
  highlight: "Cost-Effective Shared Cargo Solutions",
  description:
    "Our groupage shipping services provide an economical solution for transporting smaller shipments by combining multiple customers' goods into one shared consignment. We focus on organized cargo handling, secure packing, efficient transportation and reliable delivery coordination.",
  image: "/images/service-groupage.jpg",
  imageAlt: "Groupage shipping and consolidated cargo transportation",
  features: [
    "Shared Container Shipping",
    "Cargo Consolidation",
    "Secure Packing & Handling",
    "Domestic & International Shipping",
  ],
},
];


/* =========================================
   SVG ICON COMPONENT
========================================= */

function ServiceIcon({ type, className = "w-6 h-6" }) {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": true,
  };

  const icons = {
    home: (
      <>
        <path d="M5 22L24 6L43 22" />
        <path d="M10 19V42H38V19" />
        <path d="M19 42V28H29V42" />
        <path d="M14 24H18V28H14Z" />
        <path d="M30 24H34V28H30Z" />
      </>
    ),

    office: (
      <>
        <rect x="9" y="5" width="30" height="38" rx="2" />
        <path d="M16 13H20V17H16Z" />
        <path d="M28 13H32V17H28Z" />
        <path d="M16 23H20V27H16Z" />
        <path d="M28 23H32V27H28Z" />
        <path d="M20 43V34H28V43" />
      </>
    ),

    packing: (
      <>
        <path d="M6 15L24 6L42 15V34L24 43L6 34V15Z" />
        <path d="M6 15L24 25L42 15" />
        <path d="M24 25V43" />
        <path d="M15 10L33 20" />
      </>
    ),

    truck: (
      <>
        <path d="M3 13H29V34H3Z" />
        <path d="M29 20H37L45 28V34H29Z" />
        <path d="M36 21V28H44" />
        <circle cx="12" cy="36" r="5" />
        <circle cx="37" cy="36" r="5" />
        <path d="M3 19H25" />
      </>
    ),

    bike: (
      <>
        <circle cx="11" cy="34" r="8" />
        <circle cx="37" cy="34" r="8" />
        <path d="M11 34L20 20L28 34H11Z" />
        <path d="M20 20H29" />
        <path d="M28 34L34 21L37 34" />
        <path d="M29 21L33 17" />
        <path d="M16 17H22" />
      </>
    ),

    car: (
      <>
        <path d="M5 29L10 18L15 11H33L39 18L43 29V37H5V29Z" />
        <path d="M10 18H38" />
        <path d="M15 11L12 18" />
        <path d="M33 11L38 18" />
        <path d="M5 28H43" />
        <circle cx="13" cy="37" r="4" />
        <circle cx="35" cy="37" r="4" />
      </>
    ),

groupage: (
  <>
    <rect x="5" y="14" width="38" height="27" rx="2" />
    <path d="M12 14V41" />
    <path d="M19 14V41" />
    <path d="M26 14V41" />
    <path d="M33 14V41" />
    <path d="M5 21H43" />
    <path d="M5 34H43" />
    <path d="M12 7H36" />
    <path d="M18 3L12 7L18 11" />
    <path d="M30 3L36 7L30 11" />
  </>
),

  };

  return (
    <svg {...common}>
      {icons[type] || icons.packing}
    </svg>
  );
}


/* =========================================
   SERVICE PAGE
========================================= */


export default function Services() {
  const pageRef = useRef(null);

  useEffect(() => {
    const elements =
      pageRef.current?.querySelectorAll(".service-reveal");

    if (!elements?.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("service-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("service-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const iconTypes = [
    "home",
    "office",
    "packing",
    "truck",
    "bike",
    "car",
    "groupage",
  ];

  return (
    <main ref={pageRef} className="services-page bg-white">

      {/* HERO */}
      <section className="relative min-h-[420px] md:min-h-[480px] flex items-center overflow-hidden">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/alterimage.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#061F38]/95 via-[#082D52]/85 to-[#082D52]/55" />

        <div className="absolute -right-32 -top-32 w-96 h-96 border border-white/10 rounded-full" />

        <div className="absolute -right-16 -top-16 w-72 h-72 border border-white/10 rounded-full" />

        <div className="relative z-10 max-w-[1300px] mx-auto w-full px-5 sm:px-6 lg:px-8 py-20 md:py-24">

          <div className="max-w-3xl">

            <div className="flex items-center gap-3 text-sm text-white/65 mb-7">
              <Link href="/" className="hover:text-[#F58A24] transition">
                Home
              </Link>

              <span>/</span>

              <span className="text-[#F58A24] font-semibold">
                Services
              </span>
            </div>

            <span className="inline-flex items-center gap-3 bg-white/10 border border-white/20 rounded-full px-4 sm:px-5 py-3">

              <span className="w-2 h-2 bg-[#F37405] rounded-full animate-pulse" />

              <span className="text-white text-[10px] sm:text-xs font-bold tracking-[2px]">
                OUR PACKING & MOVING SERVICES
              </span>

            </span>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-[-1px] md:tracking-[-2px] mt-7">

              Moving Made Easy.

              <br />

              <span className="text-[#F58A24]">
                Every Service, Every Need.
              </span>

            </h1>

            <p className="text-white/75 text-sm sm:text-base md:text-lg leading-7 md:leading-8 mt-6 max-w-2xl">

              Discover complete packing, household shifting,
              office relocation and transportation solutions
              from V1 Packers & Movers Chennai.

            </p>

            <div className="flex flex-wrap gap-3 sm:gap-4 mt-8">

              <Link href="/contact" className="service-primary-btn">
                Get Free Quote →
              </Link>

              <a href="tel:7200002310" className="service-outline-btn">
                Call 72000 02310
              </a>

            </div>

          </div>

        </div>
      </section>


      {/* INTRODUCTION */}
      <section className="py-10 md:py-20 px-5 sm:px-6 bg-white">

        <div className="max-w-[900px] mx-auto text-center">

          <span className="section-tag">
            WHAT WE OFFER
          </span>

          <h2 className="section-title mt-5">
            Complete Moving Solutions
            <span className="text-[#F37405]">
              {" "}Under One Roof.
            </span>
          </h2>

          <p className="section-description mt-5 md:mt-6">
            Every relocation has different requirements.
            Explore our professional packing, moving and
            transportation services designed to make your
            next move more convenient.
          </p>

        </div>

      </section>


      {/* SERVICE CARDS */}
      <div className="service-list-wrapper">

        {services.map((service, index) => {
          const imageFirst = index % 2 === 0;

          const imageContent = (
            <div
              key={`image-${service.number}`}
              className={`service-reveal service-image-reveal ${
                imageFirst
                  ? "service-from-left"
                  : "service-from-right"
              } order-1 ${
                imageFirst ? "lg:order-1" : "lg:order-2"
              }`}
            >

              <div className="service-image-wrapper group relative">

                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading={index === 0 ? "eager" : "lazy"}
                  className="service-main-image transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#082D52]/55 via-transparent to-transparent pointer-events-none" />

                <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-white rounded-xl px-4 md:px-5 py-2 md:py-3 shadow-xl">

                  <span className="text-[#F37405] font-extrabold text-lg md:text-xl">
                    {service.number}
                  </span>

                </div>

                <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6">

                  <span className="inline-block bg-[#F37405] text-white text-[10px] md:text-xs font-bold tracking-wider px-3 md:px-4 py-2 md:py-2.5 rounded-full">
                    {service.label}
                  </span>

                </div>

              </div>

            </div>
          );


          const textContent = (
            <div
              key={`content-${service.number}`}
              className={`service-reveal service-content-reveal ${
                imageFirst
                  ? "service-from-right"
                  : "service-from-left"
              } order-2 ${
                imageFirst ? "lg:order-2" : "lg:order-1"
              }`}
            >

              <div className="max-w-xl w-full min-w-0">

                {/* ICON AND LABEL */}
                <div className="flex items-center gap-4">

                  <div className="service-detail-icon shrink-0">
                    <ServiceIcon type={iconTypes[index]} />
                  </div>

                  <div className="min-w-0">

                    <span className="text-[#F37405] font-extrabold text-[10px] sm:text-xs tracking-[2px]">
                      {service.label}
                    </span>

                    <p className="text-gray-400 text-xs mt-1">
                      V1 Packers & Movers
                    </p>

                  </div>

                </div>


                {/* TITLE */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#082D52] leading-tight tracking-[-1px] mt-5 md:mt-7">
                  {service.title}
                </h2>


                {/* HIGHLIGHT */}
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#F37405] mt-3 md:mt-4">
                  {service.highlight}
                </h3>


                {/* DESCRIPTION */}
                <p className="text-gray-500 text-sm sm:text-base leading-7 md:leading-8 mt-4 md:mt-6">
                  {service.description}
                </p>


                {/* FEATURES */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3 mt-6 md:mt-8">

                  {service.features.map((feature, featureIndex) => (

                    <div
                      key={featureIndex}
                      className="flex items-center gap-3 service-feature-item min-w-0"
                    >

                      <span className="w-7 h-7 shrink-0 rounded-full bg-orange-50 text-[#F37405] flex items-center justify-center font-bold text-sm">
                        ✓
                      </span>

                      <span className="text-[#082D52] text-sm font-semibold">
                        {feature}
                      </span>

                    </div>

                  ))}

                </div>


                {/* BUTTONS */}
                <div className="flex flex-wrap gap-3 md:gap-4 mt-7 md:mt-10">

                  <Link
                    href="/contact"
                    className="service-primary-btn"
                  >
                    Enquire Now <span>→</span>
                  </Link>

                  <a
                    href="tel:7200002310"
                    className="service-call-btn"
                  >
                    Call Us
                  </a>

                </div>

              </div>

            </div>
          );


          return (
            <section
              key={service.number}
              className={`service-detail-section ${
                index % 2 === 1
                  ? "service-alternate-bg"
                  : "bg-white"
              }`}
            >

              <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-9 md:py-20">

                <div className="service-card-grid grid grid-cols-1 lg:grid-cols-2 gap-7 md:gap-10 lg:gap-16 items-center">

                  {imageContent}
                  {textContent}

                </div>

              </div>

            </section>
          );

        })}

      </div>


      {/* CONTACT CTA */}
      <section className="relative overflow-hidden bg-[#082D52] py-14 md:py-20 px-5 md:px-6">

        <div className="absolute -right-20 -top-32 w-96 h-96 bg-[#F37405]/20 rounded-full blur-3xl" />

        <div className="absolute -left-20 -bottom-32 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl" />

        <div className="max-w-[1100px] mx-auto relative z-10 text-center">

          <span className="text-[#F58A24] text-xs font-extrabold tracking-[3px]">
            READY TO MOVE?
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-white leading-tight mt-5 md:mt-6">
            Let's Make Your Next Move Easier.
          </h2>

          <p className="text-white/65 text-sm sm:text-base md:text-lg leading-7 md:leading-8 max-w-2xl mx-auto mt-5">
            Contact our team to discuss your relocation requirements
            and get a moving quotation.
          </p>

          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-8">

            <Link href="/contact" className="service-primary-btn">
              Get Your Free Quote →
            </Link>

            <a href="tel:7200002310" className="service-outline-btn">
              Call 72000 02310
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}
