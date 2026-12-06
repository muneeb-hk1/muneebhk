import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Motion from "./components/Motion";

const jakarta = localFont({
  src: [
    { path: "../public/font/PlusJakartaSans-Regular.woff2", weight: "400" },
    { path: "../public/font/PlusJakartaSans-SemiBold.woff2", weight: "600" },
  ],
  variable: "--font-sans",
  display: "swap",
});
const degular = localFont({
  src: [
    { path: "../public/font/DegularDisplay-Regular.woff2", weight: "400" },
    { path: "../public/font/DegularDisplay-Bold.woff2", weight: "700" },
    { path: "../public/font/DegularDisplay-Black.woff2", weight: "900" },
  ],
  variable: "--font-display",
  display: "swap",
});
export const metadata: Metadata = { title: "Muneeb Hasan Khan | Software Engineer", description: "Software Engineer with 4 years of experience in React, Next.js, TypeScript, and Node.js. Explore Lestow, VisitsVisa, ShipSafer, and Vspagy." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" className={`${jakarta.variable} ${degular.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <main id="main-content" className="site-container">{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
