"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
      <path d="M5 3h4l2 5-2.5 1.5a15 15 0 0 0 6 6L16 13l5 2v4c0 1.1-.9 2-2 2C9.6 21 3 14.4 3 5c0-1.1.9-2 2-2Z" />
    </svg>
  );
}

function SocialIcon({ type }) {
  const common = "w-[17px] h-[17px]";

  if (type === "facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={common}>
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" />
      </svg>
    );
  }

  if (type === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={common}>
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.5 12a31 31 0 0 0-.5-4.8ZM9.5 15.3V8.7l6 3.3-6 3.3Z" />
    </svg>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="v1-header sticky top-0 z-[100] bg-white">

      {/* TOP BAR */}
      <div className="bg-[#061F38] text-white relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8 min-h-[42px] flex flex-wrap items-center justify-between gap-3 py-2">

          <div className="flex items-center gap-2 text-[11px] md:text-xs font-medium">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
            </span>
            Open 24 Hours – Call Us Anytime
          </div>

          <div className="hidden md:flex items-center gap-5 text-[11px] font-medium text-white/80">
            <span>
              <span className="text-[#F58A24] mr-1">✓</span>
              Free Survey & Written Quote
            </span>

            <span>
              <span className="text-[#F58A24] mr-1">★</span>
              4.9 Google Rating
            </span>
          </div>

          <a
            href="mailto:v1packersandmoverschennai@gmail.com"
            className="hidden lg:block text-[11px] text-white/80 hover:text-[#F58A24] transition"
          >
            ✉ v1packersandmoverschennai@gmail.com
          </a>

          <div className="hidden lg:flex items-center gap-2">
            {["facebook", "instagram", "youtube"].map((type) => (
              <a
                key={type}
                href={
                  type === "facebook"
                    ? "https://www.facebook.com/"
                    : type === "instagram"
                    ? "https://www.instagram.com/"
                    : "https://www.youtube.com/"
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label={type}
                className="top-social-icon"
              >
                <SocialIcon type={type} />
              </a>
            ))}
          </div>

        </div>
      </div>

      {/* MAIN NAVBAR */}
      <div className="relative bg-white border-b border-gray-100">

        {/* Orange top accent */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#F37405] via-[#F58A24] to-transparent" />

        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">

          <div className="h-[88px] flex items-center justify-between">

            {/* LOGO */}
            <Link
              href="/"
              onClick={closeMenu}
              className="relative shrink-0 header-logo"
            >
              <img
                src="/images/v1logo.png"
                alt="V1 Packers and Movers Chennai"
                className="w-[auto] md:w-[auto] h-[72px] object-contain"
              />
            </Link>

            {/* DESKTOP NAVIGATION */}
            <nav className="hidden lg:flex items-center gap-7 xl:gap-9">

              {navLinks.map((item) => {
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`v1-nav-link ${
                      active ? "v1-nav-active" : ""
                    }`}
                  >
                    <span>{item.name}</span>
                    <span className="nav-underline" />
                  </Link>
                );
              })}

            </nav>

            {/* RIGHT CONTACT */}
            <div className="hidden lg:flex items-center gap-5">

              <a
                href="tel:7200002310"
                className="header-phone-group"
              >
                <div className="phone-icon-box">
                  <PhoneIcon />
                </div>

                <div>
                  <span className="block text-[10px] text-gray-400 font-bold tracking-wider">
                    CALL US ANYTIME
                  </span>

                  <span className="block text-[16px] font-extrabold text-[#082D52]">
                    72000 02310
                  </span>

                  <span className="block text-[11px] font-medium text-gray-500">
                    94444 14331
                  </span>
                </div>
              </a>

              <Link href="/contact" className="v1-quote-button">
                <span>Get Free Quote</span>
                <span className="quote-arrow">→</span>
              </Link>

            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className={`v1-menu-toggle lg:hidden ${
                menuOpen ? "menu-active" : ""
              }`}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              <span />
              <span />
              <span />
            </button>

          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div className={`v1-mobile-menu lg:hidden ${
        menuOpen ? "mobile-open" : ""
      }`}>

        <div className="px-5 pt-4 pb-6">

          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold tracking-[2px] text-[#F37405]">
              NAVIGATION
            </span>

            <span className="text-[11px] text-gray-400">
              V1 PACKERS & MOVERS
            </span>
          </div>

          <nav>
            {navLinks.map((item, index) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={closeMenu}
                  style={{ transitionDelay: menuOpen ? `${index * 65}ms` : "0ms" }}
                  className={`v1-mobile-link ${
                    menuOpen ? "mobile-link-visible" : ""
                  } ${active ? "mobile-link-active" : ""}`}
                >
                  <span>{item.name}</span>
                  <span className="text-[#F37405]">↗</span>
                </Link>
              );
            })}
          </nav>

          {/* MOBILE CONTACT CARD */}
          <div className="mt-5 rounded-xl bg-[#F3F6F9] p-4">

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 bg-[#082D52] text-white rounded-lg flex items-center justify-center">
                <PhoneIcon />
              </div>

              <div>
                <p className="text-[10px] text-gray-500 font-bold tracking-wider">
                  CALL US – OPEN 24 HOURS
                </p>

                <a
                  href="tel:7200002310"
                  className="text-lg font-extrabold text-[#082D52]"
                >
                  72000 02310
                </a>

                <p className="text-xs text-gray-500">
                  94444 14331
                </p>
              </div>

            </div>

            <a
              href="mailto:v1packersandmoverschennai@gmail.com"
              className="block text-xs text-gray-500 mt-3 break-all"
            >
              v1packersandmoverschennai@gmail.com
            </a>

          </div>

          {/* MOBILE ACTIONS */}
          <div className="grid grid-cols-2 gap-3 mt-4">

            <a
              href="tel:7200002310"
              onClick={closeMenu}
              className="mobile-call-button"
            >
              <PhoneIcon />
              Call Now
            </a>

            <Link
              href="/contact"
              onClick={closeMenu}
              className="mobile-quote-button"
            >
              Get Free Quote →
            </Link>

          </div>

          {/* MOBILE SOCIAL */}
          <div className="flex justify-center gap-3 mt-5">
            {["facebook", "instagram", "youtube"].map((type) => (
              <a
                key={type}
                href={
                  type === "facebook"
                    ? "https://www.facebook.com/"
                    : type === "instagram"
                    ? "https://www.instagram.com/"
                    : "https://www.youtube.com/"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="top-social-icon mobile-social"
                aria-label={type}
              >
                <SocialIcon type={type} />
              </a>
            ))}
          </div>

        </div>
      </div>

    </header>
  );
}