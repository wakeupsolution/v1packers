import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import Reviews from "@/components/Reviews";
import GalleryCarousel from "@/components/GalleryCarousel";

const services = [
  {
    iconType: "house",
    number: "01",
    title: "House Shifting",
    description:
      "Reliable household relocation with professional packing, careful loading and safe transportation.",
  },
  {
    iconType: "building",
    number: "02",
    title: "Office Relocation",
    description:
      "Organized office shifting solutions designed to move your workplace with minimal disruption.",
  },
  {
    iconType: "box",
    number: "03",
    title: "Packing Services",
    description:
      "Professional packing using suitable materials to protect furniture, electronics and valuables.",
  },
  {
    iconType: "truck",
    number: "04",
    title: "Domestic Moving",
    description:
      "Reliable long-distance relocation services connecting cities across South India and beyond.",
  },
  {
    iconType: "bike",
    number: "05",
    title: "Bike Transportation",
    description:
      "Secure two-wheeler transportation with protective packing and careful vehicle handling.",
  },
  {
    iconType: "car",
    number: "06",
    title: "Car Transportation",
    description:
      "Dependable car transportation solutions with professional handling and secure movement.",
  },
];

const reasons = [
  {
    iconType: "experience",
    title: "Experienced Team",
    description:
      "Our experienced professionals focus on providing organized and dependable packing and moving services.",
  },
  {
    iconType: "transport",
    title: "Reliable Transportation",
    description:
      "Dependable transportation arrangements to make your relocation convenient and organized.",
  },
  {
    iconType: "safety",
    title: "Safe Handling",
    description:
      "Careful packing, loading and handling to protect your valuable household and office belongings.",
  },
  {
    iconType: "pricing",
    title: "Affordable Pricing",
    description:
      "Competitive quotations and transparent pricing for your relocation requirements.",
  },
  {
    iconType: "support",
    title: "24/7 Customer Support",
    description:
      "Our team is available to assist you with your packing and moving enquiries.",
  },
  {
    iconType: "ontime",
    title: "On-Time Service",
    description:
      "Organized moving schedules and coordinated transportation for a convenient relocation.",
  },
];



const gallery = [
  "/gallery/gallery (1).jpeg",
  "/gallery/gallery (2).jpeg",
  "/gallery/gallery (3).jpeg",
  "/gallery/gallery (4).jpeg",
  "/gallery/gallery (5).jpeg",
  "/gallery/gallery (6).jpeg",
];

export default function Home() {
 




  function WhyChooseIcon({ type }) {
  const common = {
    width: 34,
    height: 34,
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "why-svg-icon",
    "aria-hidden": true,
  };

  const icons = {

    // EXPERIENCE
    experience: (
      <>
        <circle cx="24" cy="17" r="10" />
        <path d="M18 26L15 43L24 37L33 43L30 26" />
        <path d="M24 11L26 15L31 16L27.5 19.5L28.5 24L24 21.5L19.5 24L20.5 19.5L17 16L22 15Z" />
      </>
    ),

    // TRANSPORTATION
    transport: (
      <>
        <path d="M4 12H29V34H4Z" />
        <path d="M29 20H37L44 27V34H29Z" />
        <path d="M36 21V27H44" />
        <circle cx="13" cy="36" r="5" />
        <circle cx="36" cy="36" r="5" />
        <path d="M4 18H24" />
      </>
    ),

    // SAFETY
    safety: (
      <>
        <path d="M24 4L40 10V21C40 32 33 40 24 44C15 40 8 32 8 21V10L24 4Z" />
        <path d="M16 23L21 28L32 17" />
      </>
    ),

    // AFFORDABLE PRICING
    pricing: (
      <>
        <circle cx="24" cy="24" r="19" />
        <path d="M30 16C28 13 20 12 18 17C16 22 21 24 25 24C30 24 32 27 29 31C26 35 19 34 17 30" />
        <path d="M24 10V38" />
      </>
    ),

    // CUSTOMER SUPPORT
    support: (
      <>
        <path d="M8 25V21C8 12 15 5 24 5C33 5 40 12 40 21V25" />
        <rect x="5" y="21" width="9" height="14" rx="4" />
        <rect x="34" y="21" width="9" height="14" rx="4" />
        <path d="M38 35C37 40 32 42 25 42H22" />
        <path d="M22 39H18V44H25" />
      </>
    ),

    // ON-TIME SERVICE
    ontime: (
      <>
        <circle cx="24" cy="24" r="19" />
        <path d="M24 12V24L32 29" />
        <path d="M15 4L11 8" />
        <path d="M33 4L37 8" />
      </>
    ),
  };

  return (
    <svg {...common}>
      {icons[type] || icons.experience}
    </svg>
  );
}

  function ServiceIcon({ type }) {
  const common = {
    width: 46,
    height: 46,
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "service-svg",
    "aria-hidden": true,
  };

  const icons = {

    // HOUSE SHIFTING
    house: (
      <>
        <path d="M5 22L24 6L43 22" />
        <path d="M10 19V42H38V19" />
        <path d="M19 42V28H29V42" />
        <path d="M14 24H18V28H14Z" />
        <path d="M30 24H34V28H30Z" />
      </>
    ),

    // OFFICE RELOCATION
    building: (
      <>
        <path d="M8 43V10L25 5V43" />
        <path d="M25 18L40 13V43H25" />
        <path d="M13 15H19" />
        <path d="M13 23H19" />
        <path d="M13 31H19" />
        <path d="M30 22H35" />
        <path d="M30 30H35" />
        <path d="M18 43V36H25" />
        <path d="M5 43H43" />
      </>
    ),

    // PACKING SERVICES
    box: (
      <>
        <path d="M6 15L24 6L42 15V34L24 43L6 34V15Z" />
        <path d="M6 15L24 25L42 15" />
        <path d="M24 25V43" />
        <path d="M15 10.5L33 20" />
        <path d="M33 20V29" />
      </>
    ),

    // DOMESTIC MOVING
    truck: (
      <>
        <path d="M3 13H29V34H3Z" />
        <path d="M29 20H37L45 28V34H29Z" />
        <path d="M35 20V28H44" />
        <circle cx="12" cy="36" r="5" />
        <circle cx="37" cy="36" r="5" />
        <path d="M3 19H25" />
        <path d="M6 9H23" />
      </>
    ),

    // BIKE TRANSPORTATION
    bike: (
      <>
        <circle cx="11" cy="34" r="8" />
        <circle cx="37" cy="34" r="8" />
        <path d="M11 34L20 20L28 34H11Z" />
        <path d="M20 20H29" />
        <path d="M28 34L34 21L37 34" />
        <path d="M29 21L33 17" />
        <path d="M16 17H22" />
        <path d="M25 18H31" />
      </>
    ),

    // CAR TRANSPORTATION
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
  };

  const selectedIcon = icons[type];

  if (!selectedIcon) {
    console.warn(`Unknown service icon: ${type}`);
    return null;
  }

  return (
    <svg {...common}>
      {selectedIcon}
    </svg>
  );
}
  return (
    <main className="overflow-hidden">

      {/* =====================================
          HERO SECTION
      ====================================== */}

      <section className="relative min-h-[650px] lg:min-h-[700px] flex items-center bg-[#082D52]">

       {/* ANIMATED BACKGROUND SLIDER */}

<HeroSlider />

{/* DARK OVERLAY */}

<div className="absolute inset-0 bg-gradient-to-r from-[#061F38]/95 via-[#082D52]/85 to-[#082D52]/65 pointer-events-none" />


        <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12 py-16 w-full">

          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">


            {/* LEFT CONTENT */}

            <div className="text-white">

              <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-white/25 bg-white/10 mb-8">

                <span className="w-9 h-9 bg-[#F37405] rounded-full flex items-center justify-center text-lg">
                  ★
                </span>

                <span className="text-sm md:text-base font-semibold">
                  Professional Packers & Movers in Chennai
                </span>

              </div>


              <h1 className="text-[42px] sm:text-5xl lg:text-[65px] font-extrabold leading-[1.13] tracking-[-2px]">

                Your Trusted Partner

                <br />

                for Safe & Reliable

                <br />

                <span className="text-[#F58A24]">
                  Home Moving
                </span>

              </h1>


              <p className="mt-7 text-base md:text-lg text-white/80 leading-8 max-w-[590px]">

                Make your relocation simple and stress-free with
                professional packing, careful handling and dependable
                transportation from V1 Packers & Movers Chennai.

              </p>


              {/* FEATURES */}

              <div className="mt-8 flex flex-wrap gap-5">

                <div className="flex items-center gap-3">

                  <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-xl">
                    🚛
                  </span>

                  <span className="font-semibold text-sm">
                    Reliable Transport
                  </span>

                </div>


                <div className="flex items-center gap-3">

                  <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-xl">
                    📦
                  </span>

                  <span className="font-semibold text-sm">
                    Professional Packing
                  </span>

                </div>

              </div>


              {/* BUTTONS */}

              <div className="flex flex-wrap gap-4 mt-10">

                <a
                  href="#contact"
                  className="bg-[#F37405] text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-[#082D52] transition duration-300"
                >
                  Get Free Quote →
                </a>

                <a
                  href="https://wa.me/919444414331"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/50 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-[#082D52] transition duration-300"
                >
                  WhatsApp Us
                </a>

              </div>


              {/* PHONE */}

              <div className="flex flex-wrap gap-6 mt-8">

                <a
                  href="tel:7200002310"
                  className="text-white font-semibold text-sm"
                >
                  ☎ 72000 02310
                </a>

                <a
                  href="tel:9444414331"
                  className="text-white font-semibold text-sm"
                >
                  ☎ 94444 14331
                </a>

              </div>

            </div>


            {/* RIGHT QUOTE FORM */}

            <div
              id="contact"
              className="bg-white rounded-[24px] p-6 md:p-9 lg:p-10 shadow-2xl"
            >

              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                ✓ Free Moving Estimate
              </div>


              <h2 className="text-2xl md:text-3xl font-bold text-[#082D52] mt-5 tracking-tight">
                Get Your Moving Quote
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                Tell us about your move. Our team will contact you.
              </p>


              <form
                action="https://formsubmit.co/arunpackersandmovers64@gmail.com"
                method="POST"
                className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-7"
              >

                <input
                  type="hidden"
                  name="_subject"
                  value="New Moving Enquiry - V1 Packers and Movers"
                />

                <input
                  type="hidden"
                  name="_captcha"
                  value="true"
                />


                {/* NAME */}

                <div>
                  <label className="form-label">
                    Your Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Enter your name"
                    className="form-input"
                  />
                </div>


                {/* PHONE */}

                <div>
                  <label className="form-label">
                    Mobile Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    required
                    pattern="[0-9]{10}"
                    maxLength={10}
                    placeholder="10-digit mobile"
                    className="form-input"
                  />
                </div>


                {/* MOVING FROM */}

                <div>
                  <label className="form-label">
                    Moving From *
                  </label>

                  <input
                    type="text"
                    name="moving_from"
                    required
                    placeholder="Area / City"
                    className="form-input"
                  />
                </div>


                {/* MOVING TO */}

                <div>
                  <label className="form-label">
                    Moving To *
                  </label>

                  <input
                    type="text"
                    name="moving_to"
                    required
                    placeholder="Area / City"
                    className="form-input"
                  />
                </div>


                {/* MOVE TYPE */}

                <div>
                  <label className="form-label">
                    Moving Type *
                  </label>

                  <select
                    name="moving_type"
                    required
                    defaultValue=""
                    className="form-input"
                  >
                    <option value="" disabled>
                      Select service
                    </option>

                    <option>House Shifting</option>
                    <option>Office Relocation</option>
                    <option>Domestic Moving</option>
                    <option>Bike Transportation</option>
                    <option>Car Transportation</option>

                  </select>
                </div>


                {/* SOURCE */}

                <div>
                  <label className="form-label">
                    Found Us Via
                  </label>

                  <select
                    name="source"
                    defaultValue=""
                    className="form-input"
                  >
                    <option value="">
                      Select
                    </option>

                    <option>Google</option>
                    <option>Instagram</option>
                    <option>Facebook</option>
                    <option>Friends</option>
                    <option>Other</option>

                  </select>
                </div>


                {/* SUBMIT */}

                <button
                  type="submit"
                  className="sm:col-span-2 bg-[#F37405] text-white py-4 rounded-full font-bold text-base hover:bg-[#082D52] transition duration-300 shadow-lg shadow-orange-100"
                >
                  Get My Free Moving Quote →
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
          ABOUT SECTION 1
      ====================================== */}

      <section className="section-padding bg-white">

        <div className="container-main grid lg:grid-cols-2 gap-14 items-center">

          {/* IMAGE */}

          <div className="relative">

            <img
              src="/images/hpabout.jpg"
              alt="Professional packing and moving service"
              className="w-full h-[350px] md:h-[480px] object-cover rounded-2xl"
            />

            <div className="absolute bottom-6 left-6 bg-white rounded-xl shadow-xl p-6">

              <h3 className="text-4xl font-extrabold text-[#F37405]">
                V1
              </h3>

              <p className="text-[#082D52] font-semibold text-sm mt-1">
                Packers & Movers
              </p>

            </div>

          </div>


          {/* CONTENT */}

          <div>

            <span className="section-tag">
              ABOUT OUR COMPANY
            </span>

            <h2 className="section-title mt-4">

              Making Every Move
              <span className="text-[#F37405]">
                {" "}Simple & Secure
              </span>

            </h2>


            <p className="section-description mt-6">

              V1 Packers & Movers Chennai provides professional packing
              and relocation solutions for homes, offices and businesses.
              We understand that moving is an important transition,
              and we focus on making the process convenient and organized.

            </p>


            <p className="section-description mt-4">

              From careful packing and loading to transportation and
              delivery, our team works to handle your belongings with
              attention and care throughout the moving process.

            </p>


            <div className="grid grid-cols-2 gap-5 mt-8">

              <div className="bg-[#F7F8FA] p-5 rounded-xl border-l-4 border-[#F37405]">

                <h3 className="text-2xl font-extrabold text-[#082D52]">
                  24/7
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  Customer Assistance
                </p>

              </div>


              <div className="bg-[#F7F8FA] p-5 rounded-xl border-l-4 border-[#034D98]">

                <h3 className="text-2xl font-extrabold text-[#082D52]">
                  Safe
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  Moving Solutions
                </p>

              </div>

            </div>


            <Link
              href="/about"
              className="inline-block mt-9 bg-[#082D52] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#F37405] transition"
            >
              Discover More →
            </Link>

          </div>

        </div>

      </section>


     {/* =========================================
    SOUTH INDIA MOVING NETWORK
========================================= */}

{/* =========================================
    V1 PACKERS & MOVERS - SERVICE NETWORK
========================================= */}

<section className="relative overflow-hidden bg-[#F7F8FA] py-20 md:py-24 px-6">

  {/* BACKGROUND DECORATION */}

  <div className="absolute top-0 right-0 w-96 h-96 bg-orange-100/40 rounded-full blur-3xl pointer-events-none"></div>
  <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl pointer-events-none"></div>

  <div className="max-w-[1300px] mx-auto relative z-10">

    {/* =====================================
        SECTION HEADER
    ====================================== */}

    <div className="text-center mb-16">

      <div className="inline-flex items-center gap-3 bg-white border border-orange-100 rounded-full px-5 py-2.5 shadow-sm">

        <span className="w-2.5 h-2.5 rounded-full bg-[#F37405] animate-pulse"></span>

        <span className="text-[#082D52] text-xs font-bold tracking-[2px]">
          OUR SERVICE NETWORK
        </span>

      </div>

      <h2 className="text-3xl md:text-5xl xl:text-[56px] leading-tight font-extrabold text-[#082D52] tracking-tight mt-7">

        Moving Beyond{" "}

        <span className="text-[#F37405]">
          Boundaries.
        </span>

        <br />

        Connecting South India.

      </h2>

      <p className="text-gray-500 text-base md:text-lg leading-8 mt-6 max-w-3xl mx-auto">

        From major Chennai neighbourhoods to interstate destinations,
        V1 Packers & Movers provides reliable household shifting,
        office relocation and transportation services across South India.

      </p>

    </div>


    {/* =====================================
        CHENNAI LOCAL SERVICE AREAS
    ====================================== */}

    <div className="mb-16">

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">

        <div>

          <span className="text-[#F37405] text-xs font-bold tracking-[2px]">
            LOCAL SERVICE COVERAGE
          </span>

          <h3 className="text-2xl md:text-3xl font-extrabold text-[#082D52] mt-3">
            Major Service Areas in Chennai
          </h3>

          <p className="text-gray-500 mt-3 leading-7">
            Professional packing and moving services across Chennai and surrounding locations.
          </p>

        </div>

        <div className="inline-flex items-center gap-2 bg-orange-50 text-[#F37405] px-5 py-3 rounded-full text-sm font-bold w-fit">

          <span className="w-2 h-2 bg-[#F37405] rounded-full animate-pulse"></span>

          06 Major Locations

        </div>

      </div>


      {/* LOCAL AREA CARDS */}

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">

        {[
          "Medavakkam",
          "Mambakkam",
          "Chengalpattu",
          "Sithalapakkam",
          "Sembakkam",
          "Vandalur",
        ].map((area, index) => (

          <div
            key={area}
            className="group bg-white p-5 md:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#F37405]/40 hover:-translate-y-1 transition-all duration-300"
          >

            <div className="flex items-center justify-between gap-2">

              <div className="w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center text-[#F37405] group-hover:bg-[#F37405] group-hover:text-white transition">

                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M12 22s8-4.5 8-12a8 8 0 1 0-16 0c0 7.5 8 12 8 12Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>

              </div>

              <span className="text-gray-300 font-bold text-sm">
                0{index + 1}
              </span>

            </div>

            <h4 className="text-[#082D52] font-extrabold text-base md:text-xl mt-5">
              {area}
            </h4>

            <p className="text-gray-400 text-xs md:text-sm mt-2">
              Packing & Moving Services
            </p>

            <div className="w-0 group-hover:w-12 h-1 bg-[#F37405] rounded-full mt-4 transition-all duration-500"></div>

          </div>

        ))}

      </div>

    </div>


    {/* =====================================
        SOUTH INDIA STATE COVERAGE
    ====================================== */}

    <div className="mb-16">

      <div className="mb-8">

        <span className="text-[#F37405] text-xs font-bold tracking-[2px]">
          INTERSTATE RELOCATION
        </span>

        <h3 className="text-2xl md:text-3xl font-extrabold text-[#082D52] mt-3">
          Moving Services Across South India
        </h3>

        <p className="text-gray-500 mt-3 leading-7 max-w-2xl">
          Connecting cities and destinations through reliable
          household shifting, office relocation and goods transportation.
        </p>

      </div>


      {/* STATE CARDS */}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">

        {[
          {
            name: "Tamil Nadu",
            number: "01",
            description: "Local & Interstate Moving",
          },
          {
            name: "Kerala",
            number: "02",
            description: "Relocation Services",
          },
          {
            name: "Karnataka",
            number: "03",
            description: "Household Transportation",
          },
          {
            name: "Andhra Pradesh",
            number: "04",
            description: "Moving & Shifting",
          },
        ].map((state) => (

          <div
            key={state.number}
            className="relative overflow-hidden bg-[#082D52] rounded-2xl p-5 md:p-7 group hover:bg-[#F37405] transition-all duration-500"
          >

            {/* BACKGROUND CIRCLE */}

            <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-white/5 group-hover:bg-white/10 transition"></div>

            <div className="relative z-10">

              <div className="flex items-center justify-between">

                <span className="text-[#F58A24] group-hover:text-white/80 font-bold text-sm">
                  {state.number}
                </span>

                <span className="w-2.5 h-2.5 rounded-full bg-[#F37405] group-hover:bg-white animate-pulse"></span>

              </div>

              <h4 className="text-white text-lg md:text-xl font-extrabold mt-7">
                {state.name}
              </h4>

              <p className="text-white/55 text-xs mt-3 leading-6">
                {state.description}
              </p>

              <div className="w-10 h-1 bg-[#F37405] group-hover:bg-white rounded-full mt-5 transition-all"></div>

            </div>

          </div>

        ))}

      </div>

    </div>


    {/* =====================================
        MAJOR TRANSPORTATION ROUTES
    ====================================== */}

    <div>

      <div className="mb-8">

        <span className="text-[#F37405] text-xs font-bold tracking-[2px]">
          INTERCITY TRANSPORTATION
        </span>

        <h3 className="text-2xl md:text-3xl font-extrabold text-[#082D52] mt-3">
          Our Major Transportation Routes
        </h3>

        <p className="text-gray-500 mt-3 leading-7 max-w-2xl">
          Reliable transportation and relocation services
          between Chennai and Coimbatore in both directions.
        </p>

      </div>


      {/* ROUTE CARDS */}

      <div className="grid md:grid-cols-2 gap-6">


        {/* CHENNAI TO COIMBATORE */}

        <div className="relative overflow-hidden bg-[#082D52] rounded-3xl p-7 md:p-9 shadow-xl group">

          <div className="absolute -right-16 -top-16 w-60 h-60 bg-[#F37405]/15 rounded-full blur-3xl"></div>

          <div className="relative z-10">

            <div className="flex items-center justify-between">

              <span className="text-[#F58A24] text-xs font-bold tracking-[2px]">
                MAJOR ROUTE 01
              </span>

              <span className="bg-white/10 text-white text-xs px-4 py-2 rounded-full">
                Outbound
              </span>

            </div>

            <div className="flex items-center justify-between gap-3 mt-9">

              <div>

                <p className="text-white/45 text-xs font-bold tracking-widest">
                  FROM
                </p>

                <h4 className="text-white text-xl sm:text-2xl md:text-3xl font-extrabold mt-2">
                  Chennai
                </h4>

              </div>


              <div className="flex-1 flex flex-col items-center">

                <span className="text-[#F58A24] text-3xl group-hover:translate-x-2 transition-transform duration-500">
                  →
                </span>

                <div className="w-full border-t border-dashed border-white/30 mt-1"></div>

              </div>


              <div className="text-right">

                <p className="text-white/45 text-xs font-bold tracking-widest">
                  TO
                </p>

                <h4 className="text-white text-xl sm:text-2xl md:text-3xl font-extrabold mt-2">
                  Coimbatore
                </h4>

              </div>

            </div>

            <p className="text-white/60 text-sm leading-7 mt-8">
              Household shifting, office relocation and goods
              transportation from Chennai to Coimbatore.
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-[#F58A24] font-bold text-sm mt-6 hover:text-white transition"
            >
              Enquire About This Route
              <span className="text-lg">→</span>
            </Link>

          </div>

        </div>


        {/* COIMBATORE TO CHENNAI */}

        <div className="relative overflow-hidden bg-[#082D52] rounded-3xl p-7 md:p-9 shadow-xl group">

          <div className="absolute -right-16 -top-16 w-60 h-60 bg-blue-400/15 rounded-full blur-3xl"></div>

          <div className="relative z-10">

            <div className="flex items-center justify-between">

              <span className="text-[#F58A24] text-xs font-bold tracking-[2px]">
                MAJOR ROUTE 02
              </span>

              <span className="bg-white/10 text-white text-xs px-4 py-2 rounded-full">
                Return Route
              </span>

            </div>

            <div className="flex items-center justify-between gap-3 mt-9">

              <div>

                <p className="text-white/45 text-xs font-bold tracking-widest">
                  FROM
                </p>

                <h4 className="text-white text-xl sm:text-2xl md:text-3xl font-extrabold mt-2">
                  Coimbatore
                </h4>

              </div>


              <div className="flex-1 flex flex-col items-center">

                <span className="text-[#F58A24] text-3xl group-hover:translate-x-2 transition-transform duration-500">
                  →
                </span>

                <div className="w-full border-t border-dashed border-white/30 mt-1"></div>

              </div>


              <div className="text-right">

                <p className="text-white/45 text-xs font-bold tracking-widest">
                  TO
                </p>

                <h4 className="text-white text-xl sm:text-2xl md:text-3xl font-extrabold mt-2">
                  Chennai
                </h4>

              </div>

            </div>

            <p className="text-white/60 text-sm leading-7 mt-8">
              Convenient household shifting, office relocation
              and goods transportation from Coimbatore to Chennai.
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-[#F58A24] font-bold text-sm mt-6 hover:text-white transition"
            >
              Enquire About This Route
              <span className="text-lg">→</span>
            </Link>

          </div>

        </div>

      </div>

    </div>


    {/* =====================================
        BOTTOM CTA
    ====================================== */}

    <div className="mt-16 bg-white border border-gray-100 rounded-3xl p-8 md:p-10 shadow-sm">

      <div className="flex flex-col md:flex-row items-center justify-between gap-7">

        <div className="text-center md:text-left">

          <span className="text-[#F37405] text-xs font-bold tracking-[2px]">
            PLAN YOUR NEXT MOVE
          </span>

          <h3 className="text-2xl md:text-3xl font-extrabold text-[#082D52] mt-3">
            Moving Anywhere? We're Ready.
          </h3>

          <p className="text-gray-500 mt-3 leading-7">
            Contact our team for household shifting,
            office relocation and transportation services.
          </p>

        </div>

        <div className="flex flex-wrap justify-center gap-3">

          <a
            href="tel:7200002310"
            className="bg-[#082D52] text-white px-7 py-4 rounded-full font-bold hover:bg-[#F37405] transition-all"
          >
            Call Now
          </a>

          <a
            href="https://wa.me/917200002310"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#F37405] text-white px-7 py-4 rounded-full font-bold hover:bg-[#082D52] transition-all"
          >
            WhatsApp Us
          </a>

        </div>

      </div>

    </div>

  </div>

</section>


      {/* =========================================
    PREMIUM MOVING SERVICES SECTION
========================================= */}

<section className="services-modern-section relative overflow-hidden py-24 px-6">

  {/* BACKGROUND DECORATIONS */}

  <div className="services-bg-circle services-circle-one"></div>
  <div className="services-bg-circle services-circle-two"></div>

  <div className="max-w-[1300px] mx-auto relative z-10">

    {/* SECTION HEADING */}

    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">

      <div className="max-w-2xl">

        <div className="inline-flex items-center gap-3 bg-white border border-orange-100 rounded-full px-5 py-2.5 shadow-sm">

          <span className="w-2 h-2 rounded-full bg-[#F37405] animate-pulse"></span>

          <span className="text-[#F37405] text-xs font-extrabold tracking-[2px]">
            WHAT WE DO
          </span>

        </div>


        <h2 className="text-4xl md:text-5xl xl:text-[55px] font-extrabold text-[#082D52] leading-[1.15] tracking-[-2px] mt-6">

          Moving Made Easy,

          <br />

          <span className="text-[#F37405]">
            Services Made Better.
          </span>

        </h2>

        <p className="text-gray-500 text-base md:text-lg leading-8 mt-6 max-w-xl">

          From carefully packing your belongings to delivering them
          safely, we provide complete relocation solutions designed
          around your moving needs.

        </p>

      </div>


      {/* RIGHT SIDE LABEL */}

      <div className="hidden lg:flex items-center gap-4 pb-3">

        <div className="w-14 h-14 bg-[#082D52] rounded-2xl flex items-center justify-center">

          <svg
            className="w-7 h-7 text-[#F58A24]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <path d="M3 7H21" />
            <path d="M7 3L3 7L7 11" />
            <path d="M17 13L21 17L17 21" />
            <path d="M21 17H3" />
          </svg>

        </div>

        <div>
          <p className="text-[#082D52] font-extrabold text-lg">
            Complete Moving Care
          </p>

          <p className="text-gray-400 text-sm">
            One team. Every moving need.
          </p>
        </div>

      </div>

    </div>


    {/* SERVICES GRID */}

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

      {services.map((service, index) => (

        <div
          key={service.number}
          className="creative-service-card group"
          style={{
            animationDelay: `${index * 120}ms`,
          }}
        >

          {/* CARD TOP */}

          <div className="flex items-start justify-between">

            {/* SVG ICON */}

            <div className="service-icon-box">

              <div className="service-icon-glow"></div>

              <ServiceIcon type={service.iconType} />

            </div>


            {/* NUMBER */}

            <span className="service-number">
              {service.number}
            </span>

          </div>


          {/* CARD CONTENT */}

          <div className="mt-8">

            <h3 className="text-[21px] md:text-2xl font-bold text-[#082D52] tracking-tight group-hover:text-[#F37405] transition-colors duration-300">

              {service.title}

            </h3>


            <p className="text-gray-500 text-sm leading-7 mt-4 min-h-[84px]">

              {service.description}

            </p>

          </div>


          {/* BOTTOM LINK */}

          <div className="service-card-bottom mt-7 pt-5 flex items-center justify-between">

            <Link
              href="/services"
              className="service-explore-link inline-flex items-center gap-3 font-bold text-sm text-[#082D52] group-hover:text-[#F37405] transition-colors"
            >

              Explore Service

              <span className="service-arrow">
                →
              </span>

            </Link>


            <span className="service-card-indicator"></span>

          </div>


          {/* HOVER DECORATION */}

          <div className="service-card-decoration"></div>

        </div>

      ))}

    </div>


    {/* BOTTOM CTA */}

    <div className="mt-14 bg-[#082D52] rounded-3xl px-7 py-8 md:px-10 md:py-9 flex flex-col md:flex-row items-center justify-between gap-7 relative overflow-hidden">

      <div className="absolute -right-16 -top-24 w-64 h-64 bg-[#F37405]/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 text-center md:text-left">

        <h3 className="text-white text-2xl md:text-3xl font-extrabold">
          Looking for a Reliable Moving Partner?
        </h3>

        <p className="text-white/60 text-sm mt-3">
          Let our experienced team help make your next move simple.
        </p>

      </div>


      <Link
        href="/contact"
        className="relative z-10 shrink-0 inline-flex items-center gap-4 bg-[#F37405] text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-white hover:text-[#082D52] hover:-translate-y-1 transition-all duration-300"
      >

        Get Your Free Quote

        <span className="text-xl">→</span>

      </Link>

    </div>

  </div>

</section>


    {/* =========================================
    WHY CHOOSE US - ANIMATED TIMELINE
========================================= */}

<section className="why-timeline-section relative overflow-hidden py-24 px-6">

  {/* BACKGROUND DECORATION */}

  <div className="absolute top-0 right-0 w-96 h-96 bg-orange-100/30 rounded-full blur-3xl"></div>
  <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl"></div>

  <div className="max-w-[1150px] mx-auto relative z-10">

    {/* SECTION HEADING */}

    <div className="text-center max-w-2xl mx-auto mb-20">

      <span className="inline-flex items-center gap-3 bg-white border border-orange-100 px-5 py-2.5 rounded-full shadow-sm">

        <span className="w-2 h-2 bg-[#F37405] rounded-full animate-pulse"></span>

        <span className="text-[#F37405] text-xs font-extrabold tracking-[2px]">
          WHY CHOOSE V1
        </span>

      </span>

      <h2 className="text-4xl md:text-5xl font-extrabold text-[#082D52] mt-7 tracking-tight leading-tight">

        Moving With Confidence,

        <br />

        <span className="text-[#F37405]">
          Every Step of the Way.
        </span>

      </h2>

      <p className="text-gray-500 text-base leading-8 mt-5">
        Your belongings deserve professional care. Discover what makes
        V1 Packers & Movers a dependable relocation partner.
      </p>

    </div>


    {/* TIMELINE */}

    <div className="why-timeline relative">

      {reasons.map((reason, index) => (

        <div
          key={index}
          className="why-timeline-row"
          style={{
            animationDelay: `${index * 180}ms`,
          }}
        >

          {/* LEFT CARD */}

          <div className="why-timeline-left">

            {index % 2 === 0 && (

              <div className="why-timeline-card timeline-card-left group">

                <div className="flex items-center justify-between">

                 <div className="why-timeline-icon">
  <WhyChooseIcon type={reason.iconType} />
</div>

                  <span className="why-timeline-number">
                    0{index + 1}
                  </span>

                </div>

                <h3 className="text-xl md:text-2xl font-bold text-[#082D52] mt-7 group-hover:text-[#F37405] transition-colors">
                  {reason.title}
                </h3>

                <p className="text-gray-500 text-sm leading-7 mt-4">
                  {reason.description}
                </p>

                <div className="why-card-bottom-line"></div>

              </div>

            )}

          </div>


          {/* CENTER TIMELINE NODE */}

          <div className="why-timeline-center">

            <div className="why-timeline-node">

              <span>
                {index + 1}
              </span>

            </div>

          </div>


          {/* RIGHT CARD */}

          <div className="why-timeline-right">

            {index % 2 !== 0 && (

              <div className="why-timeline-card timeline-card-right group">

                <div className="flex items-center justify-between">

                 <div className="why-timeline-icon">
  <WhyChooseIcon type={reason.iconType} />
</div>

                  <span className="why-timeline-number">
                    0{index + 1}
                  </span>

                </div>

                <h3 className="text-xl md:text-2xl font-bold text-[#082D52] mt-7 group-hover:text-[#F37405] transition-colors">
                  {reason.title}
                </h3>

                <p className="text-gray-500 text-sm leading-7 mt-4">
                  {reason.description}
                </p>

                <div className="why-card-bottom-line"></div>

              </div>

            )}

          </div>

        </div>

      ))}

    </div>


    {/* BOTTOM MESSAGE */}

    <div className="mt-16 text-center">

      <div className="inline-flex flex-col sm:flex-row items-center gap-5 bg-[#082D52] rounded-2xl px-8 py-6 shadow-xl">

        <div className="w-14 h-14 rounded-2xl bg-[#F37405] flex items-center justify-center text-2xl text-white">
          🚛
        </div>

        <div className="text-center sm:text-left">

          <h3 className="text-white text-xl font-bold">
            Your Move. Our Commitment.
          </h3>

          <p className="text-white/60 text-sm mt-1">
            Experience a smoother and more convenient relocation.
          </p>

        </div>

        <Link
          href="/contact"
          className="bg-[#F37405] text-white px-7 py-3.5 rounded-full font-bold text-sm hover:bg-white hover:text-[#082D52] transition duration-300"
        >
          Get Free Quote →
        </Link>

      </div>

    </div>

  </div>

</section>


   <Reviews />


   <GalleryCarousel gallery={gallery} />


      {/* =====================================
          CTA SECTION
      ====================================== */}

      <section className="bg-[#F37405] py-16 px-6">

        <div className="max-w-[1300px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">

          <div>

            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Planning Your Next Move?
            </h2>

            <p className="text-white/90 mt-3">
              Let our team make your relocation simple and convenient.
            </p>

          </div>


          <div className="flex flex-wrap gap-4">

            <a
              href="tel:7200002310"
              className="bg-white text-[#082D52] px-8 py-4 rounded-full font-bold hover:bg-[#082D52] hover:text-white transition"
            >
              Call Now →
            </a>

            <a
              href="https://wa.me/919444414331"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-[#082D52] transition"
            >
              WhatsApp Us
            </a>

          </div>

        </div>

      </section>


    </main>
  );
}