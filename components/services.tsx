type ServiceItem = {
  title: string;
  desc: string;
  time: string;
};

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    title: "속눈썹 펌",
    desc: "눈매·모질에 맞춰 컬/두께/각도를 1:1 맞춤 디자인.",
    time: "약 60–90분",
  },
  {
    title: "LED 속눈썹 연장",
    desc: "눈시림을 줄이고 유지력을 높인 LED 전용 시술.",
    time: "약 90–120분",
  },
  {
    title: "펌 + 포인트 연장 패키지",
    desc: "자연스러운 볼륨 포인트로 마스카라 프리 완성.",
    time: "약 90–120분",
  },
  {
    title: "리터치/관리",
    desc: "유지 상태에 맞춘 리터치로 깔끔하게 복원.",
    time: "약 30–60분",
  },
];

export function ServicesSection({
  services = DEFAULT_SERVICES,
}: {
  services?: ServiceItem[];
}) {
  return (
    <section id="services" className="mx-auto w-full max-w-6xl px-6 py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-medium tracking-[0.2em] text-foreground/60">
          SERVICES
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
          서비스/메뉴
        </h2>
        <p className="mt-3 text-foreground/75">
          메뉴명 + 한 줄 설명으로 간단하게 정리했어요.
        </p>
      </div>

      <div className="mt-8 divide-y divide-foreground/10">
        {services.map((s) => (
          <div key={s.title} className="py-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="text-base font-semibold">{s.title}</div>
              <div className="text-sm text-foreground/60">{s.time}</div>
            </div>
            <div className="mt-2 text-foreground/75">{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}


