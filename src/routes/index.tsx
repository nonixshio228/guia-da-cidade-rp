import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, Check, X } from "lucide-react";
import cityHero from "@/assets/city-hero.jpg";
import { CITY_NAME, PENALTY_TIERS, RULE_SECTIONS } from "@/data/rules";

const NAV_ITEMS = [
  ...RULE_SECTIONS.map((s) => ({ id: s.id, label: s.title })),
  { id: "punicoes", label: "Punições e Advertências" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${CITY_NAME} — Regras da Cidade RP` },
      {
        name: "description",
        content: `Regulamento oficial da cidade ${CITY_NAME}: conceitos de RP, zonas seguras, assaltos, facções e punições explicados de forma simples.`,
      },
      { property: "og:title", content: `${CITY_NAME} — Regras da Cidade RP` },
      {
        property: "og:description",
        content: `Regulamento oficial da cidade ${CITY_NAME}: conceitos de RP, zonas seguras, assaltos, facções e punições explicados de forma simples.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeId, setActiveId] = useState<string>(NAV_ITEMS[0]?.id ?? "conceitos");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) setActiveId(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="relative flex min-h-[72vh] items-end overflow-hidden border-b border-border">
        <img
          src={cityHero}
          alt={`Vista noturna da cidade ${CITY_NAME}`}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="hero-scrim absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-14 pt-28 sm:px-8 sm:pb-20">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
            Regulamento Oficial
          </p>
          <h1 className="mt-2 text-6xl font-extrabold uppercase leading-[0.94] tracking-tight text-foreground sm:text-7xl md:text-8xl">
            {CITY_NAME}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground/85 sm:text-lg">
            Todas as regras da cidade explicadas em linguagem direta, com exemplos práticos do que
            pode e do que não pode fazer em cada situação.
          </p>
          <a
            href="#conceitos"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Ler o regulamento
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      <nav
        aria-label="Seções do regulamento"
        className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur lg:hidden"
      >
        <div className="mx-auto flex gap-2 overflow-x-auto px-4 py-3">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                activeId === item.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-accent"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <main className="mx-auto flex max-w-6xl gap-12 px-5 py-12 sm:px-8 lg:py-16">
        <aside className="hidden w-60 shrink-0 lg:block">
          <nav aria-label="Índice do regulamento" className="sticky top-10 space-y-1">
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Índice
            </p>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  activeId === item.id
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 flex-1 space-y-16">
          {RULE_SECTIONS.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-20">
              <h2 className="text-3xl font-bold uppercase tracking-wide text-foreground sm:text-4xl">
                {section.title}
              </h2>
              <p className="mt-1.5 text-base text-muted-foreground">{section.subtitle}</p>

              <div className="mt-6 space-y-4">
                {section.rules.map((rule) => (
                  <article
                    key={rule.id}
                    className="rounded-xl border border-border bg-card p-5 sm:p-6"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-xl font-bold text-primary">
                        {rule.code}
                      </span>
                      <h3 className="text-2xl font-bold tracking-wide text-card-foreground">
                        {rule.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-base leading-relaxed text-card-foreground/90">
                      {rule.summary}
                    </p>

                    {(rule.allowed || rule.forbidden) && (
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {rule.allowed && (
                          <div className="rounded-lg bg-allowed-muted p-3.5">
                            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-allowed">
                              <Check className="h-4 w-4" aria-hidden="true" />
                              Pode fazer
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                              {rule.allowed}
                            </p>
                          </div>
                        )}
                        {rule.forbidden && (
                          <div className="rounded-lg bg-forbidden-muted p-3.5">
                            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forbidden">
                              <X className="h-4 w-4" aria-hidden="true" />
                              Não pode fazer
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                              {rule.forbidden}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          ))}

          <section id="punicoes" className="scroll-mt-20">
            <h2 className="text-3xl font-bold uppercase tracking-wide text-foreground sm:text-4xl">
              Punições e Advertências
            </h2>
            <p className="mt-1.5 text-base text-muted-foreground">
              Transparência sobre como a equipe aplica penalidades quando alguma regra é quebrada.
            </p>

            <div className="mt-6 space-y-3">
              {PENALTY_TIERS.map((tier) => (
                <div
                  key={tier.level}
                  className="rounded-xl border border-border bg-card p-5 sm:flex sm:items-start sm:justify-between sm:gap-6"
                >
                  <div className="sm:w-64 sm:shrink-0">
                    <h3 className="text-xl font-bold tracking-wide text-primary">{tier.level}</h3>
                    <p className="mt-1 text-sm font-medium text-foreground/85">
                      {tier.consequence}
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:mt-0 sm:flex-1">
                    {tier.examples}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-border py-10 text-center text-sm text-muted-foreground">
        <p>
          {CITY_NAME} — Regulamento Oficial. Bom senso e respeito vêm sempre em primeiro lugar.
        </p>
      </footer>
    </div>
  );
}
