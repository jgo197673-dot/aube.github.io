export function BookingSection() {
  const instagramUrl = "https://instagram.com/aube_lash_";
  const naverBookingUrl = "https://m.booking.naver.com/booking/13/bizes/1011635";

  return (
    <section id="booking" className="mx-auto w-full max-w-6xl px-6 py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-medium tracking-[0.2em] text-foreground/60">
          LOCATION & BOOKING
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
          위치/예약
        </h2>

        <div className="mt-6 space-y-3 text-foreground/75">
          <p>주소: 제주특별자치도 제주시 연북로 158 (연동 440-5)</p>
          <p>영업시간: (추후 입력)</p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={naverBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-background hover:opacity-90"
          >
            네이버 예약하기
          </a>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full border border-foreground/20 bg-transparent px-6 text-sm font-semibold text-foreground hover:bg-black/5"
          >
            인스타그램 보기
          </a>
        </div>
      </div>
    </section>
  );
}


