type ReviewItem = {
  quote: string;
  author: string;
};

const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    quote:
      "눈시림이 거의 없어서 편했고, 디자인도 자연스럽게 딱 원하는 느낌이었어요.",
    author: "LED 연장 고객",
  },
  {
    quote:
      "펌 유지력이 좋아서 아침 준비 시간이 줄었어요. 상담도 꼼꼼해서 믿음 갔습니다.",
    author: "속눈썹 펌 고객",
  },
  {
    quote:
      "민감한 편인데도 부담 없이 시술받았어요. 다음 리터치도 여기로 예약할게요.",
    author: "리터치 고객",
  },
];

export function ReviewsSection({
  reviews = DEFAULT_REVIEWS,
}: {
  reviews?: ReviewItem[];
}) {
  return (
    <section id="reviews" className="mx-auto w-full max-w-6xl px-6 py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-medium tracking-[0.2em] text-foreground/60">
          REVIEWS
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
          후기
        </h2>
      </div>

      <div className="mt-8 space-y-8">
        {reviews.map((r) => (
          <figure key={r.author} className="py-2">
            <blockquote className="text-lg leading-relaxed text-foreground/80">
              <span className="text-accent text-3xl leading-none">“</span>
              {r.quote}
              <span className="text-accent text-3xl leading-none">”</span>
            </blockquote>
            <figcaption className="mt-3 text-sm text-foreground/60">
              {r.author}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


