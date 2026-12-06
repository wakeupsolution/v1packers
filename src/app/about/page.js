import Link from "next/link";

/* =========================================
   SVG ICON COMPONENT
========================================= */

function AboutIcon({ type }) {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "w-9 h-9 about-svg-icon",
    "aria-hidden": true,
  };

  const icons = {
    mission: (
      <>
        <circle cx="24" cy="24" r="19" />
        <circle cx="24" cy="24" r="11" />
        <circle cx="24" cy="24" r="4" />
        <path d="M24 5V10M43 24H38M24 43V38M5 24H10" />
      </>
    ),

    vision: (
      <>
        <path d="M4 24S11 11 24 11S44 24 44 24S37 37 24 37S4 24 4 24Z" />
        <circle cx="24" cy="24" r="7" />
        <circle cx="24" cy="24" r="2" />
      </>
    ),

    values: (
      <>
        <path d="M24 43S7 34 7 20V9L24 4L41 9V20C41 34 24 43 24 43Z" />
        <path d="M16 23L22 29L33 17" />
      </>
    ),
  };

  return (
    <svg {...common}>
      {icons[type] || icons.values}
    </svg>
  );
}


/* =========================================
   ABOUT PAGE
========================================= */

export default function About() {
  return (
    <main className="overflow-hidden bg-white">

      {/* =====================================
          SECTION 1 - ABOUT HERO BANNER
      ====================================== */}

      <section className="relative min-h-[420px] md:min-h-[480px] flex items-center overflow-hidden">

        {/* BACKGROUND IMAGE */}

        <div
          className="absolute inset-0 bg-cover bg-center about-hero-bg"
          style={{
            backgroundImage: "url('/images/alterimage.jpg')",
          }}
        />

        {/* OVERLAY */}

        <div className="absolute inset-0 bg-gradient-to-r from-[#061F38]/95 via-[#082D52]/85 to-[#082D52]/55" />


        {/* DECORATIVE CIRCLES */}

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
                About Us
              </span>

            </div>


            {/* LABEL */}

            <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 rounded-full px-5 py-3">

              <span className="w-2 h-2 bg-[#F37405] rounded-full animate-pulse"></span>

              <span className="text-white text-xs font-bold tracking-[2px]">
                GET TO KNOW V1 PACKERS & MOVERS
              </span>

            </div>


            {/* HEADING */}

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-[-2px] mt-7">

              Moving People.

              <br />

              <span className="text-[#F58A24]">
                Connecting Places.
              </span>

            </h1>


            {/* DESCRIPTION */}

            <p className="text-white/75 text-base md:text-lg leading-8 mt-6 max-w-2xl">

              Discover V1 Packers & Movers Chennai, your relocation
              partner for professional packing, transportation and
              dependable moving solutions.

            </p>


            {/* BUTTONS */}

            <div className="flex flex-wrap gap-4 mt-9">

              <Link
                href="/contact"
                className="about-primary-btn"
              >
                Get Free Quote →
              </Link>

              <a
                href="tel:7200002310"
                className="about-outline-btn"
              >
                Call Us Now
              </a>

            </div>

          </div>

        </div>

      </section>



      {/* =====================================
          SECTION 2 - ABOUT COMPANY
      ====================================== */}

      <section className="relative overflow-hidden bg-white py-24 px-6">

        <div className="max-w-[1300px] mx-auto grid lg:grid-cols-2 gap-16 items-center">


          {/* LEFT IMAGE */}

          <div className="relative about-image-wrap">

            <div className="absolute -top-5 -left-5 w-32 h-32 border-t-4 border-l-4 border-[#F37405] rounded-tl-3xl"></div>

            <img
              src="/images/hpabout.jpg"
              alt="V1 Packers and Movers professional relocation services"
              className="relative z-10 w-full h-[380px] md:h-[510px] object-cover rounded-[25px] shadow-xl"
            />


            {/* IMAGE BADGE */}

            <div className="absolute z-20 bottom-7 left-5 right-5 md:left-8 md:right-8 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl flex items-center gap-4">

              <div className="w-14 h-14 rounded-2xl bg-orange-50 text-[#F37405] flex items-center justify-center shrink-0">

                <svg
                  viewBox="0 0 48 48"
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M4 12H29V34H4Z" />
                  <path d="M29 20H37L44 27V34H29Z" />
                  <circle cx="13" cy="36" r="5" />
                  <circle cx="36" cy="36" r="5" />
                </svg>

              </div>

              <div>

                <h3 className="text-[#082D52] font-extrabold text-lg">
                  V1 Packers & Movers
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  Your Moving Partner in Chennai
                </p>

              </div>

            </div>


            <div className="absolute -bottom-5 -right-5 w-32 h-32 border-b-4 border-r-4 border-[#F37405] rounded-br-3xl"></div>

          </div>



          {/* RIGHT CONTENT */}

          <div className="relative">

            <span className="section-tag">
              ABOUT OUR COMPANY
            </span>


            <h2 className="text-4xl md:text-5xl font-extrabold text-[#082D52] leading-[1.2] tracking-[-1.5px] mt-6">

              Making Every Move

              <span className="text-[#F37405]">
                {" "}Simple & Secure.
              </span>

            </h2>


            <p className="text-gray-500 text-base leading-8 mt-7">

              V1 Packers & Movers Chennai provides professional packing,
              transportation and relocation solutions for residential
              and commercial moving requirements. We understand that
              moving to a new place involves many important details,
              and we focus on making the experience organized and convenient.

            </p>


            <p className="text-gray-500 text-base leading-8 mt-5">

              From preparing your belongings and arranging suitable
              packing materials to coordinating transportation and
              delivery, our focus is on careful handling, clear
              communication and dependable moving support.

            </p>


            {/* HIGHLIGHTS */}

            <div className="grid sm:grid-cols-2 gap-5 mt-9">

              {/* HIGHLIGHT 1 */}

              <div className="about-highlight">

                <div className="about-highlight-icon">

                  <AboutIcon type="values" />

                </div>

                <div>

                  <h4>Careful Handling</h4>

                  <p>
                    Attention to your belongings
                  </p>

                </div>

              </div>


              {/* HIGHLIGHT 2 */}

              <div className="about-highlight">

                <div className="about-highlight-icon">

                  <AboutIcon type="mission" />

                </div>

                <div>

                  <h4>Customer Support</h4>

                  <p>
                    Assistance throughout your move
                  </p>

                </div>

              </div>

            </div>


            {/* BUTTON */}

            <Link
              href="/services"
              className="inline-flex items-center gap-3 mt-10 bg-[#082D52] text-white px-8 py-4 rounded-full font-bold hover:bg-[#F37405] transition duration-300 group"
            >

              Explore Our Services

              <span className="text-xl group-hover:translate-x-2 transition-transform">
                →
              </span>

            </Link>

          </div>

        </div>

      </section>



      {/* =====================================
          SECTION 3 - MISSION VISION VALUES
      ====================================== */}

      <section className="relative overflow-hidden bg-[#F7F8FA] py-24 px-6">

        {/* BACKGROUND DECORATIONS */}

        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-100/40 rounded-full blur-3xl"></div>

        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl"></div>


        <div className="max-w-[1300px] mx-auto relative z-10">


          {/* SECTION HEADING */}

          <div className="text-center max-w-2xl mx-auto mb-16">

            <span className="inline-flex items-center gap-3 bg-white border border-orange-100 px-5 py-2.5 rounded-full">

              <span className="w-2 h-2 bg-[#F37405] rounded-full animate-pulse"></span>

              <span className="text-[#F37405] text-xs font-extrabold tracking-[2px]">
                WHAT DRIVES US
              </span>

            </span>


            <h2 className="text-4xl md:text-5xl font-extrabold text-[#082D52] mt-7 tracking-tight">

              Our Purpose &

              <span className="text-[#F37405]">
                {" "}Principles.
              </span>

            </h2>


            <p className="text-gray-500 text-base leading-8 mt-5">

              Our commitment is built on customer care, dependable
              service and responsible relocation solutions.

            </p>

          </div>



          {/* THREE CARDS */}

          <div className="grid md:grid-cols-3 gap-7">

            {/* MISSION */}

            <div className="about-purpose-card group">

              <div className="flex items-center justify-between">

                <div className="about-purpose-icon">
                  <AboutIcon type="mission" />
                </div>

                <span className="text-5xl font-extrabold text-gray-100 group-hover:text-orange-200 transition-colors">
                  01
                </span>

              </div>


              <h3 className="text-2xl font-extrabold text-[#082D52] mt-9 group-hover:text-[#F37405] transition-colors">
                Our Mission
              </h3>


              <p className="text-gray-500 text-sm leading-8 mt-5">

                To provide convenient and dependable packing and
                relocation services through professional handling,
                organized transportation and customer-focused support.

              </p>


              <div className="about-card-line"></div>

            </div>



            {/* VISION */}

            <div className="about-purpose-card group">

              <div className="flex items-center justify-between">

                <div className="about-purpose-icon">
                  <AboutIcon type="vision" />
                </div>

                <span className="text-5xl font-extrabold text-gray-100 group-hover:text-orange-200 transition-colors">
                  02
                </span>

              </div>


              <h3 className="text-2xl font-extrabold text-[#082D52] mt-9 group-hover:text-[#F37405] transition-colors">
                Our Vision
              </h3>


              <p className="text-gray-500 text-sm leading-8 mt-5">

                To build lasting customer relationships by delivering
                consistent moving experiences and becoming a trusted
                relocation partner across South India.

              </p>


              <div className="about-card-line"></div>

            </div>



            {/* VALUES */}

            <div className="about-purpose-card group">

              <div className="flex items-center justify-between">

                <div className="about-purpose-icon">
                  <AboutIcon type="values" />
                </div>

                <span className="text-5xl font-extrabold text-gray-100 group-hover:text-orange-200 transition-colors">
                  03
                </span>

              </div>


              <h3 className="text-2xl font-extrabold text-[#082D52] mt-9 group-hover:text-[#F37405] transition-colors">
                Our Values
              </h3>


              <p className="text-gray-500 text-sm leading-8 mt-5">

                We believe in safety, reliability, transparency,
                professionalism and customer satisfaction in every
                packing and moving assignment.

              </p>


              <div className="about-card-line"></div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}