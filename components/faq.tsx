type FaqItem = {
  q: string;
  a: string;
};

const DEFAULT_FAQS: FaqItem[] = [
  {
    q: "시술 시간은 얼마나 걸리나요?",
    a: "시술 종류와 눈 상태에 따라 달라요. 보통 펌은 60–90분, LED 연장은 90–120분 정도 소요됩니다.",
  },
  {
    q: "민감성 눈도 LED 연장 가능한가요?",
    a: "개인차가 있지만, LED 전용 방식은 자극을 줄이는 데 도움될 수 있어요. 방문 전 상담으로 컨디션을 확인해드릴게요.",
  },
  {
    q: "유지 기간과 리터치 주기는 어떻게 되나요?",
    a: "평균 4–8주를 목표로 디자인해요. 깔끔한 유지감을 위해 2–3주 리터치를 권장드립니다.",
  },
  {
    q: "세안·메이크업은 언제부터 가능한가요?",
    a: "시술 직후 안내드리는 주의사항을 따라주세요. 일반적으로 당일 강한 오일·문지름은 피하는 것을 권장합니다.",
  },
];

export function FAQSection({ faqs = DEFAULT_FAQS }: { faqs?: FaqItem[] }) {
  return (
    <section id="faq" className="mx-auto w-full max-w-6xl px-6 py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-medium tracking-[0.2em] text-foreground/60">
          FAQ
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
          자주 묻는 질문
        </h2>
      </div>

      <div className="mt-8 divide-y divide-foreground/10">
        {faqs.map((f) => (
          <div key={f.q} className="py-6">
            <div className="text-base font-semibold md:text-lg">{f.q}</div>
            <div className="mt-3 text-foreground/75">{f.a}</div>
          </div>
        ))}
      </div>
    </section>
  );
}


