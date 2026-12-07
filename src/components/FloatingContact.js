"use client";

import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaPhoneAlt,
} from "react-icons/fa";

const socialLinks = [
  {
    name: "WhatsApp",
    icon: <FaWhatsapp />,
    link: "https://wa.me/919444414331",
    className: "float-whatsapp",
  },
  {
    name: "Instagram",
    icon: <FaInstagram />,
    link: "https://www.instagram.com/v1packersandmoverschennai/",
    className: "float-instagram",
  },
  {
    name: "Facebook",
    icon: <FaFacebookF />,
    link: "https://www.facebook.com/profile.php?id=61597448600044",
    className: "float-facebook",
  },
  {
    name: "Call",
    icon: <FaPhoneAlt />,
    link: "tel:7200002310",
    className: "float-call",
  },
];

export default function FloatingContact() {
  return (
    <div className="floating-contact-wrapper">
      {socialLinks.map((item, index) => (
        <a
          key={item.name}
          href={item.link}
          target={item.name === "Call" ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={item.name}
          title={item.name}
          className={`floating-contact-btn ${item.className}`}
          style={{ animationDelay: `${index * 0.15}s` }}
        >
          <span className="floating-contact-icon">{item.icon}</span>
          <span className="floating-contact-label">{item.name}</span>
        </a>
      ))}
    </div>
  );
}