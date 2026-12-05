import { Outlet } from "react-router-dom";
import HomeNavbar from "../components/LandingPage/HomeNavbar";
import { HeroSection } from "../components/LandingPage/HeroSection";
import { Features } from "../components/LandingPage/Features";
import TeamSection from "../components/LandingPage/TeamSection";
import { PriceSection } from "../components/LandingPage/PriceSection";
import { CtaSection } from "../components/LandingPage/CtaSection";
import { Footer } from "../components/LandingPage/Footer";

// Tailwind's max-width variants are exclusive: max-[641px] includes the original 640px breakpoint.
export default function LandingPage() {
  return (
    <div className="bg-white font-[Arial,Helvetica,sans-serif] text-base leading-[1.6] text-[#17212f] antialiased">
      <a
        className="fixed top-3 left-3 z-100 -translate-y-[160%] rounded-md bg-white px-5 py-3 text-[#6d28d9]
          focus:translate-y-0 focus-visible:outline-3 focus-visible:outline-offset-[5px]
          focus-visible:outline-[#6d28d9]"
        href="#main-content"
      >
        Skip to content
      </a>
      <HomeNavbar />
      <main id="main-content" tabIndex={-1} className="scroll-mt-[100px] focus:outline-none">
        <HeroSection />
        <Features />
        <TeamSection />
        <PriceSection />
        <CtaSection />
      </main>
      <Footer />
      <Outlet />
    </div>
  );
}
