import { GoogleTagManager } from "@next/third-parties/google";
import { Fraunces, Outfit } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import Navbar from "./components/navbar";
import "./css/globals.scss";
import ScrollToTop from "./components/helper/scroll-to-top";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
  variable: "--font-serif",
});

export const viewport = {
  themeColor: "#090b0a",
};

export const metadata = {
  openGraph: {
    title: "Yeabsira Dereje Alemayhu — Backend Software Engineer",
    type: "website",
    locale: "en",
  },
  title: "Yeabsira Dereje Alemayhu — Backend Software Engineer",
  description:
    "Backend Software Engineer with nearly three years of experience building microservices and event-driven systems in Java/Spring Boot and TypeScript/NestJS. I lead backend architecture for a lifestyle booking platform, with a focus on reliable distributed processing, resilience, and observability.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${serif.variable}`}>
      <body className={`${outfit.className} bg-[#090b0a] text-[#f4efe6] antialiased`}>
        <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM} />

        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#d6b48a] focus:px-4 focus:py-2 focus:text-sm focus:text-[#1a1610]"
        >
          Skip to content
        </a>

        <div className="h-px w-full bg-[#d6b48a]" />

        <main id="main" className="relative mx-auto min-h-screen max-w-[76rem] px-6 sm:px-10 lg:px-12">
          <Navbar />
          {children}
          <ScrollToTop />
        </main>

        <Footer />
      </body>
    </html>
  );
}
