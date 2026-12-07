import Link from "next/link";

export default function Footer() {
  const services = [
    "House Shifting",
    "Office Relocation",
    "Packing Services",
    "Domestic Moving",
    "Bike Transportation",
    "Car Transportation",
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Services", href: "/services" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <footer className="relative bg-[#061F38] text-white overflow-hidden">

      {/* Background Decoration */}
      <div className="absolute -right-32 -top-32 w-96 h-96 border border-white/5 rounded-full pointer-events-none" />
      <div className="absolute -right-20 -top-20 w-72 h-72 border border-white/5 rounded-full pointer-events-none" />

      <div className="relative max-w-[1300px] mx-auto px-6 pt-16 pb-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">

          {/* COMPANY */}
          <div>

            <Link href="/" className="inline-block">
              <img
                src="/images/v1logo.png"
                alt="V1 Packers and Movers Chennai"
                className="w-[190px] h-[75px] object-contain bg-white rounded-lg p-2"
              />
            </Link>

            <p className="text-white/60 text-sm leading-7 mt-6">
              V1 Packers & Movers Chennai provides reliable packing,
              transportation and relocation solutions for homes and offices.
              We make every move safe, smooth and stress-free.
            </p>

            {/* SOCIAL MEDIA */}
            <div className="flex items-center gap-3 mt-7">

              {/* FACEBOOK */}
              <a
                href="https://www.facebook.com/profile.php?id=61597448600044"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="footer-social"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.2H7.3V13h2.8v8h3.4Z" />
                </svg>
              </a>

              {/* INSTAGRAM */}
              <a
                href="https://www.instagram.com/v1packersandmoverschennai/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="footer-social"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="w-5 h-5"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              {/* YOUTUBE */}
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="footer-social"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12s0 3.2.5 4.9a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.7.5-4.9.5-4.9s0-3.2-.5-4.9ZM9.5 15.5v-7l6 3.5-6 3.5Z" />
                </svg>
              </a>

            </div>
          </div>

          {/* QUICK LINKS */}
          <div>

            <h3 className="text-lg font-bold text-white mb-7">
              Quick Links
              <span className="block w-10 h-[3px] bg-[#F37405] mt-3 rounded-full" />
            </h3>

            <ul className="flex flex-col gap-4">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-3 text-sm text-white/60 hover:text-[#F58A24] transition"
                  >
                    <span className="text-[#F37405] group-hover:translate-x-1 transition">
                      →
                    </span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

          </div>

          {/* SERVICES */}
          <div>

            <h3 className="text-lg font-bold text-white mb-7">
              Our Services
              <span className="block w-10 h-[3px] bg-[#F37405] mt-3 rounded-full" />
            </h3>

            <ul className="flex flex-col gap-4">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="group flex items-center gap-3 text-sm text-white/60 hover:text-[#F58A24] transition"
                  >
                    <span className="text-[#F37405] group-hover:translate-x-1 transition">
                      →
                    </span>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>

          </div>

          {/* CONTACT INFORMATION */}
          <div>

            <h3 className="text-lg font-bold text-white mb-7">
              Contact Information
              <span className="block w-10 h-[3px] bg-[#F37405] mt-3 rounded-full" />
            </h3>

            <div className="flex flex-col gap-6">

              {/* PHONE */}
              <div className="flex items-start gap-4">

                <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg bg-[#F37405]/15 text-[#F58A24]">
                  ☎
                </div>

                <div>
                  <p className="text-white font-semibold text-sm mb-2">
                    Phone Number
                  </p>

                  <a
                    href="tel:+917200002310"
                    className="block text-white/60 text-sm hover:text-[#F58A24] transition mb-2"
                  >
                    +91 72000 02310
                  </a>

                  <a
                    href="tel:+919444414331"
                    className="block text-white/60 text-sm hover:text-[#F58A24] transition"
                  >
                    +91 94444 14331
                  </a>
                </div>

              </div>

              {/* EMAIL */}
              <div className="flex items-start gap-4">

                <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg bg-[#F37405]/15 text-[#F58A24]">
                  ✉
                </div>

                <div className="min-w-0">
                  <p className="text-white font-semibold text-sm mb-2">
                    Email Address
                  </p>

                  <a
                    href="mailto:v1packersandmoverschennai@gmail.com"
                    className="text-white/60 text-sm hover:text-[#F58A24] transition break-all"
                  >
                    v1packersandmoverschennai@gmail.com
                  </a>
                </div>

              </div>

              {/* ADDRESS */}
              <div className="flex items-start gap-4">

                <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg bg-[#F37405]/15 text-[#F58A24]">
                  📍
                </div>

                <div>
                  <p className="text-white font-semibold text-sm mb-2">
                    Office Address
                  </p>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=4%2F124%2C+Pallavan+Nagar%2C+5th+Street%2C+Medavakkam%2C+Chennai+600100"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 text-sm leading-7 hover:text-[#F58A24] transition"
                  >
                    4/124, Pallavan Nagar,
                    5th Street, Medavakkam,
                    Chennai - 600 100.
                  </a>
                </div>

              </div>

            </div>

            {/* WHATSAPP BUTTON */}
            <a
              href="https://wa.me/919444414331"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 mt-7 w-full bg-[#F37405] hover:bg-[#F58A24] text-white py-3.5 px-5 rounded-lg font-bold text-sm transition-all duration-300 hover:-translate-y-1"
            >
              WhatsApp Us
              <span>→</span>
            </a>

          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-white/10 mt-16 pt-7">

          <div className="flex flex-col md:flex-row justify-between items-center gap-5">

            <p className="text-white/50 text-xs md:text-sm text-center">
              © 2026{" "}
              <span className="text-white font-semibold">
                V1 Packers & Movers Chennai
              </span>
              . All Rights Reserved.
            </p>

            {/* DESIGN CREDIT */}
            <div className="flex items-center justify-center gap-3">

              <span className="text-white/60 text-xs md:text-sm whitespace-nowrap">
                Designed & Developed by
              </span>

              <a
                href="https://wakeupsolution.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center"
              >
                <img
                  src="/images/wakeup.png"
                  alt="WakeUp Solution"
                  className="h-9 w-auto max-w-[150px] object-contain"
                />
              </a>

            </div>

          </div>

        </div>

      </div>
    </footer>
  );
}