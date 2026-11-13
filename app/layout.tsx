import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Motion from "./components/Motion";

const generalSans = localFont({
  src: [
    { path: "../public/font/GeneralSans-Regular.otf", weight: "400", style: "normal" },
    { path: "../public/font/GeneralSans-Semibold.otf", weight: "600", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
});
export const metadata: Metadata = { title: "Muneeb | Frontend UI Developer" };
const themeScript = `(function(){var theme;try{theme=localStorage.getItem('portfolio-theme')}catch(e){}if(theme!=='light'&&theme!=='dark'){theme='light'}document.documentElement.dataset.theme=theme})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" className={generalSans.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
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
