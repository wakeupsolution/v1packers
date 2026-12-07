"use client";

import Link from "next/link";
import { useState, useEffect } from "react";


/* =========================================
   CONTACT DETAILS
========================================= */

const contactDetails = {
  phone1: "7871995823",
  phone2: "7871995824",
  // email: "v1packersandmoverschennai@gmail.com",
  email:"rajhussain1042003@gmail.com",
  address: "Chennai, Tamil Nadu, India",
};


/* =========================================
   SVG ICONS
========================================= */

function ContactIcon({ type }) {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "w-7 h-7",
  };

  const icons = {
    phone: (
      <>
        <path d="M14 5H9C7 5 6 7 6 9C6 27 21 42 39 42C41 42 43 40 43 38V33L32 28L27 34C21 32 16 27 14 21L20 16L14 5Z" />
      </>
    ),

    email: (
      <>
        <rect x="5" y="9" width="38" height="30" rx="4" />
        <path d="M6 13L24 27L42 13" />
      </>
    ),

    location: (
      <>
        <path d="M24 44S8 28 8 19A16 16 0 0 1 40 19C40 28 24 44 24 44Z" />
        <circle cx="24" cy="19" r="5" />
      </>
    ),

    clock: (
      <>
        <circle cx="24" cy="24" r="19" />
        <path d="M24 12V24L32 29" />
      </>
    ),
  };

  return <svg {...common}>{icons[type]}</svg>;
}


/* =========================================
   CONTACT PAGE
========================================= */

export default function Contact() {
const [today, setToday] = useState("");

useEffect(() => {
  const currentDate = new Date();

  const formattedDate = [
    currentDate.getFullYear(),
    String(currentDate.getMonth() + 1).padStart(2, "0"),
    String(currentDate.getDate()).padStart(2, "0"),
  ].join("-");

  setToday(formattedDate);
}, []);




  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    bhk: "",
    movingFrom: "",
    movingTo: "",
    date: "",
    message: "",
  });


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  /* WHATSAPP FORM SUBMISSION */

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
*NEW MOVING ENQUIRY - V1 PACKERS & MOVERS*

Name: ${formData.name}
Mobile: ${formData.phone}
Email: ${formData.email}

Service: ${formData.service}
House Type: ${formData.bhk}

Moving From: ${formData.movingFrom}
Moving To: ${formData.movingTo}

Shifting Date: ${formData.date}

Additional Details: ${formData.message}
    `;

    const whatsappURL =
      `https://wa.me/91${contactDetails.phone1}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  };


  return (
    <main className="overflow-hidden bg-white">

      {/* =====================================
          SECTION 1 - HERO
      ====================================== */}


{/* HERO SECTION */}
<section className="relative min-h-[420px] md:min-h-[480px] flex items-center overflow-hidden">

  {/* BACKGROUND IMAGE */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage: "url('/images/alterimage.jpg')",
    }}
  />

  {/* OVERLAY */}
  <div className="absolute inset-0 bg-gradient-to-r from-[#061F38]/95 via-[#082D52]/85 to-[#082D52]/55" />

  {/* DECORATIONS */}
  <div className="absolute -right-32 -top-32 w-96 h-96 border border-white/10 rounded-full" />

  <div className="absolute -right-16 -top-16 w-72 h-72 border border-white/10 rounded-full" />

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
          Contact Us
        </span>

      </div>

      {/* LABEL */}
      <div className="inline-flex items-center gap-4 bg-white/10 border border-white/20 rounded-full px-5 py-3 mb-6">

        <span className="w-2 h-2 bg-[#F37405] rounded-full" />

        <span className="text-white text-xs font-bold tracking-[2px]">
          GET IN TOUCH WITH US
        </span>

      </div>

      {/* HEADING */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-[-2px] mt-3">

        Let's Plan Your
        <br />

        <span className="text-[#F58A24]">
          Next Move.
        </span>

      </h1>

      {/* DESCRIPTION */}
      <p className="text-white/75 text-base md:text-lg leading-8 mt-6 max-w-2xl">

        Looking for reliable packers and movers in Chennai?
        Contact our team for professional relocation assistance
        and a free moving quotation.

      </p>

      {/* BUTTONS */}
      <div className="flex flex-wrap gap-4 mt-9">

        {/* PRIMARY BUTTON */}
        <Link
          href="#contact-form"
          className="service-primary-btn"
        >
          Get Free Quote
          <span className="text-xl">→</span>
        </Link>

        {/* SECONDARY BUTTON */}
        <a
          href="tel:7200002310"
          className="service-outline-btn"
        >
          Call: 72000 02310
        </a>

      </div>

    </div>

  </div>

</section>




      {/* =====================================
          SECTION 2 - CONTACT FORM & DETAILS
      ====================================== */}

      <section className="py-20 px-6 bg-[#F7F8FA]">

        <div className="max-w-[1300px] mx-auto">

          <div className="grid lg:grid-cols-12 gap-10">


            {/* =====================================
                LEFT - CONTACT INFORMATION
            ====================================== */}

            <div className="lg:col-span-4">

              <span className="section-tag">
                CONTACT INFORMATION
              </span>


              <h2 className="text-3xl md:text-4xl font-extrabold text-[#082D52] mt-5 leading-tight">

                We're Here To

                <span className="text-[#F37405]">
                  {" "}Help You.
                </span>

              </h2>


              <p className="text-gray-500 leading-8 mt-5">

                Have questions about your upcoming move?
                Reach out to our team. We will help you discuss
                your relocation requirements.

              </p>



              {/* PHONE */}

              <div className="contact-info-card mt-9">

                <div className="contact-info-icon">
                  <ContactIcon type="phone" />
                </div>

                <div>

                  <h3 className="text-[#082D52] font-bold">
                    Phone Number
                  </h3>

                  <a
                    href={`tel:${contactDetails.phone1}`}
                    className="block text-gray-500 text-sm mt-2 hover:text-[#F37405]"
                  >
                    +91 72000 02310
                  </a>

                  <a
                    href={`tel:${contactDetails.phone2}`}
                    className="block text-gray-500 text-sm mt-2 hover:text-[#F37405]"
                  >
                    +91 94444 14331
                  </a>

                </div>

              </div>



              {/* EMAIL */}

              <div className="contact-info-card mt-5">

                <div className="contact-info-icon">
                  <ContactIcon type="email" />
                </div>

                <div>

                  <h3 className="text-[#082D52] font-bold">
                    Email Address
                  </h3>

                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="block text-gray-500 text-sm mt-2 break-all hover:text-[#F37405]"
                  >
                    {contactDetails.email}
                  </a>

                </div>

              </div>



              {/* ADDRESS */}

              <div className="contact-info-card mt-5">

                <div className="contact-info-icon">
                  <ContactIcon type="location" />
                </div>

                <div>

                  <h3 className="text-[#082D52] font-bold">
                    Our Location
                  </h3>

                  <p className="text-gray-500 text-sm leading-7 mt-2">
                     4/124, Pallavan Nagar,
                    5th Street, Medavakkam,
                    Chennai - 600 100.
                  </p>

                </div>

              </div>



              {/* WORKING HOURS */}

              <div className="contact-info-card mt-5">

                <div className="contact-info-icon">
                  <ContactIcon type="clock" />
                </div>

                <div>

                  <h3 className="text-[#082D52] font-bold">
                    Working Hours
                  </h3>

                  <p className="text-gray-500 text-sm mt-2">
                    Available 24 Hours
                  </p>

                  <p className="text-gray-400 text-xs mt-1">
                    Call us anytime for enquiries.
                  </p>

                </div>

              </div>



              {/* WHATSAPP BUTTON */}

              <a
                href={`https://wa.me/919444414331`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#25D366] text-white w-full py-4 rounded-xl font-bold mt-8 hover:bg-[#1da851] transition duration-300"
              >

                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6"
                  fill="currentColor"
                >
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.33 4.97L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91A9.84 9.84 0 0 0 19.06 5a9.84 9.84 0 0 0-7.02-3Zm0 18.15a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.2 8.2 0 0 1-1.26-4.37 8.25 8.25 0 0 1 8.25-8.25 8.18 8.18 0 0 1 5.83 2.42 8.18 8.18 0 0 1 2.42 5.83 8.26 8.26 0 0 1-8.25 8.24Zm4.53-6.18c-.25-.13-1.48-.73-1.71-.81-.23-.08-.4-.13-.57.13-.17.25-.65.81-.8.98-.15.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.5-1.4-1.75-.15-.25-.02-.39.11-.52.12-.12.25-.29.38-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.57-1.37-.78-1.88-.2-.49-.41-.42-.57-.43h-.49c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.02 2.61.13.17 1.77 2.7 4.28 3.79.6.26 1.07.41 1.44.53.6.19 1.14.16 1.57.1.48-.07 1.48-.61 1.69-1.2.21-.59.21-1.1.15-1.2-.06-.1-.23-.16-.48-.29Z" />
                </svg>

                Chat With Us On WhatsApp

              </a>

            </div>



            {/* =====================================
                RIGHT - ENQUIRY FORM
            ====================================== */}

            <div className="lg:col-span-8">

              <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100">


                {/* FORM HEADING */}

                <div className="mb-9">

                  <span className="text-[#F37405] text-xs font-extrabold tracking-[2px]">
                    FREE MOVING QUOTATION
                  </span>

                  <h2 className="text-3xl font-extrabold text-[#082D52] mt-3">
                    Request A Free Quote
                  </h2>

                  <p className="text-gray-500 text-sm mt-3 leading-7">
                    Fill in your moving details. Our team can contact
                    you to discuss your relocation requirements.
                  </p>

                </div>



                {/* FORM */}

                <form onSubmit={handleSubmit} className="space-y-6">


                  {/* NAME + PHONE */}

                  <div className="grid md:grid-cols-2 gap-6">

                    <div>

                      <label className="contact-label">
                        Full Name *
                      </label>

                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        required
                        className="contact-input"
                      />

                    </div>


                    <div>

                      <label className="contact-label">
                        Mobile Number *
                      </label>

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter mobile number"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        required
                        className="contact-input"
                      />

                    </div>

                  </div>



                  {/* EMAIL + SERVICE */}

                  <div className="grid md:grid-cols-2 gap-6">

                    <div>

                      <label className="contact-label">
                        Email Address
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter email address"
                        className="contact-input"
                      />

                    </div>


                    <div>

                      <label className="contact-label">
                        Select Service *
                      </label>

                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="contact-input"
                      >

                        <option value="">
                          Choose a service
                        </option>

                        <option value="House Shifting">
                          House Shifting
                        </option>

                        <option value="Office Relocation">
                          Office Relocation
                        </option>

                        <option value="Packing Services">
                          Packing Services
                        </option>

                        <option value="Domestic Moving">
                          Domestic Moving
                        </option>

                        <option value="Bike Transportation">
                          Bike Transportation
                        </option>

                        <option value="Car Transportation">
                          Car Transportation
                        </option>

                      </select>

                    </div>

                  </div>



                  {/* BHK SELECTION */}

                  <div>

                    <label className="contact-label">
                      Select House Type *
                    </label>

                    <select
                      name="bhk"
                      value={formData.bhk}
                      onChange={handleChange}
                      required
                      className="contact-input"
                    >

                      <option value="">
                        Select BHK Type
                      </option>

                      <option value="1 BHK">
                        1 BHK
                      </option>

                      <option value="2 BHK">
                        2 BHK
                      </option>

                      <option value="3 BHK">
                        3 BHK
                      </option>

                      <option value="4 BHK">
                        4 BHK
                      </option>

                      <option value="Other">
                        Other
                      </option>

                    </select>

                  </div>



                  {/* MOVING FROM + TO */}

                  <div className="grid md:grid-cols-2 gap-6">

                    <div>

                      <label className="contact-label">
                        Moving From *
                      </label>

                      <input
                        type="text"
                        name="movingFrom"
                        value={formData.movingFrom}
                        onChange={handleChange}
                        placeholder="Enter pickup location"
                        required
                        className="contact-input"
                      />

                    </div>


                    <div>

                      <label className="contact-label">
                        Moving To *
                      </label>

                      <input
                        type="text"
                        name="movingTo"
                        value={formData.movingTo}
                        onChange={handleChange}
                        placeholder="Enter destination location"
                        required
                        className="contact-input"
                      />

                    </div>

                  </div>



                  {/* DATE */}

                 <div>
  <label className="contact-label">
    Preferred Shifting Date *
  </label>

  <input
    type="date"
    name="date"
    value={formData.date}
    onChange={handleChange}
    min={today || undefined}
    required
    className="contact-input"
  />
</div>


                  {/* MESSAGE */}

                  <div>

                    <label className="contact-label">
                      Additional Requirements
                    </label>

                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="4"
                      placeholder="Tell us about your moving requirements..."
                      className="contact-input resize-none"
                    />

                  </div>



                  {/* SUBMIT */}

                  <button
                    type="submit"
                    className="w-full bg-[#F37405] text-white py-4 rounded-xl font-bold text-base hover:bg-[#082D52] transition duration-300 shadow-lg shadow-orange-100 flex items-center justify-center gap-3"
                  >

                    Submit Enquiry Via WhatsApp

                    <span className="text-xl">
                      →
                    </span>

                  </button>


                  <p className="text-center text-gray-400 text-xs">
                    Your enquiry details will be sent to our WhatsApp number.
                  </p>

                </form>

              </div>

            </div>

          </div>

        </div>

      </section>



      {/* =====================================
          SECTION 3 - GOOGLE MAP
      ====================================== */}

      <section className="py-20 px-6 bg-white">

        <div className="max-w-[1300px] mx-auto">

          <div className="text-center mb-12">

            <span className="section-tag">
              FIND OUR LOCATION
            </span>

            <h2 className="section-title mt-5">
              Serving Chennai & Beyond
            </h2>

            <p className="section-description mt-5">
              Contact our team for packing and moving assistance
              across Chennai and surrounding locations.
            </p>

          </div>


          {/* GOOGLE MAP */}

          <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-100">

            <iframe
              src="https://maps.google.com/maps?q=Chennai%2C%20Tamil%20Nadu%2C%20India&t=&z=11&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="V1 Packers and Movers Chennai location map"
              allowFullScreen
            />

          </div>


          <div className="text-center mt-8">

            <a
              href="https://www.google.com/maps/search/?api=1&query=Chennai+Tamil+Nadu+India"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#082D52] text-white px-8 py-4 rounded-full font-bold hover:bg-[#F37405] transition"
            >

              View On Google Maps →

            </a>

          </div>

        </div>

      </section>



      {/* =====================================
          SECTION 4 - BOTTOM CTA
      ====================================== */}

      <section className="bg-[#082D52] py-20 px-6">

        <div className="max-w-[1000px] mx-auto text-center">

          <span className="text-[#F58A24] text-xs font-bold tracking-[3px]">
            YOUR MOVE STARTS HERE
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-6">

            Planning To Relocate?

          </h2>

          <p className="text-white/65 mt-5 leading-8">
            Let V1 Packers & Movers Chennai help you plan
            your next relocation.
          </p>

          <a
            href={`tel:${contactDetails.phone1}`}
            className="inline-flex items-center gap-3 bg-[#F37405] text-white px-9 py-4 rounded-full font-bold mt-9 hover:bg-white hover:text-[#082D52] transition duration-300"
          >

            Call Now – 72000 02310 →

          </a>

        </div>

      </section>

    </main>
  );
}