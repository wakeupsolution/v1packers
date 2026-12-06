import "./globals.css";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  title: "V1 Packers and Movers Chennai | Home Shifting Services",
  description:
    "V1 Packers and Movers Chennai offers house shifting, office relocation, packing, bike transportation and car transportation services.",
};

export default function RootLayout({ children }) {
  return (
      <html lang="en">
      <body className={inter.className}>
        <Header />

        {children}

        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}