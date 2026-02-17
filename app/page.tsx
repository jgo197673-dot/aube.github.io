import { AboutSection } from "@/components/about";
import { BeforeAfterSection } from "@/components/before-after";
import { BookingSection } from "@/components/booking";
import { FAQSection } from "@/components/faq";
import { HeroSection } from "@/components/hero";
import { ReviewsSection } from "@/components/reviews";
import { ServicesSection } from "@/components/services";

export default function Home() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-black/5 bg-background/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-baseline gap-2">
            <span className="text-lg font-semibold tracking-tight">AUBELASH</span>
            <span className="text-xs text-black/60">Jeju Lash Studio</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-black/70 md:flex">
            <a className="hover:text-foreground" href="#about">
              소개
            </a>
            <a className="hover:text-foreground" href="#services">
              서비스
            </a>
            <a className="hover:text-foreground" href="#gallery">
              Before & After
            </a>
            <a className="hover:text-foreground" href="#reviews">
              후기
            </a>
            <a className="hover:text-foreground" href="#faq">
              FAQ
            </a>
            <a className="hover:text-foreground" href="#booking">
              위치/예약
            </a>
          </nav>
          <a
            href="#booking"
            className="inline-flex h-10 items-center justify-center rounded-full bg-[#2b2118] px-4 text-sm font-medium text-white hover:bg-[#3a2c20]"
          >
            예약하기
          </a>
        </div>
      </header>

      <main className="text-[16px] leading-relaxed md:text-[17px]">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <BeforeAfterSection />
        <ReviewsSection />
        <FAQSection />
        <BookingSection />
      </main>

      <footer className="border-t border-black/5 bg-background">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-10 text-sm text-black/60 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-foreground">AUBELASH</span>
            <span className="text-black/50">© {new Date().getFullYear()}</span>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a className="hover:text-foreground" href="#about">
              소개
            </a>
            <a className="hover:text-foreground" href="#services">
              서비스
            </a>
            <a className="hover:text-foreground" href="#faq">
              FAQ
            </a>
            <a className="hover:text-foreground" href="#booking">
              예약
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
