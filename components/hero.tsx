import { ThemeSongButton } from "./theme-song-button";

export function HeroSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-medium tracking-[0.2em] text-foreground/60 motion-safe:animate-[aube-fade-up_700ms_ease-out_both]">
          JEJU LASH STUDIO
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight motion-safe:animate-[aube-fade-up_800ms_ease-out_80ms_both] md:text-5xl">
          제주 연동 LED 속눈썹·펌 전문 AUBELASH
        </h1>
        <p className="mt-5 text-base text-foreground/75 motion-safe:animate-[aube-fade-up_850ms_ease-out_140ms_both] md:text-lg">
          눈시림을 줄인 LED 연장과 1:1 맞춤 펌으로, 4–8주 유지되는 마스카라
          프리 라이프를 경험해보세요.
        </p>

        <div className="mt-8 flex flex-col gap-3 motion-safe:animate-[aube-fade-up_900ms_ease-out_220ms_both] sm:flex-row sm:justify-center">
          <a
            href="#booking"
            className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-background hover:opacity-90"
          >
            예약하기
          </a>
          <a
            href="https://m.booking.naver.com/booking/13/bizes/1011635"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full border border-foreground/20 bg-transparent px-6 text-sm font-semibold text-foreground hover:bg-black/5"
          >
            네이버 예약하기
          </a>
        </div>

        <div className="mt-6 motion-safe:animate-[aube-fade-up_950ms_ease-out_300ms_both]">
          <ThemeSongButton src="/theme-song.mp3" />
        </div>
      </div>
    </section>
  );
}


