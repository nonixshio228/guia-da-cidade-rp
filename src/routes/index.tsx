import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Check, Scale, Search, X } from "lucide-react";
import cityHero from "@/assets/city-hero.jpg";
import { PenalCodeView } from "@/components/PenalCodeView";
import { CITY_NAME, PENALTY_TIERS, RULE_SECTIONS } from "@/data/rules";

type ActiveTab = "regras" | "codigo-penal";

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
  const [activeTab, setActiveTab] = useState<ActiveTab>("regras");
  const [rulesQuery, setRulesQuery] = useState("");
  const [penalQuery, setPenalQuery] = useState("");
  const [activeId, setActiveId] = useState<string>(NAV_ITEMS[0]?.id ?? "conceitos");

  const normalizedRulesQuery = rulesQuery.trim().toLowerCase();

  const filteredSections = useMemo(() => {
    if (!normalizedRulesQuery) return RULE_SECTIONS;
    return RULE_SECTIONS.map((section) => ({
      ...section,
      rules: section.rules.filter((rule) =>
        `${section.title} ${rule.code} ${rule.title} ${rule.summary} ${rule.allowed ?? ""} ${rule.forbidden ?? ""}`
          .toLowerCase()
          .includes(normalizedRulesQuery),
      ),
    })).filter((section) => section.rules.length > 0);
  }, [normalizedRulesQuery]);

  const filteredPenalties = useMemo(() => {
    if (!normalizedRulesQuery) return PENALTY_TIERS;
    return PENALTY_TIERS.filter((tier) =>
      `${tier.level} ${tier.consequence} ${tier.examples}`
        .toLowerCase()
        .includes(normalizedRulesQuery),
    );
  }, [normalizedRulesQuery]);

  useEffect(() => {
    if (activeTab !== "regras") return;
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
  }, [activeTab, normalizedRulesQuery]);

  const hasRulesResults = filteredSections.length > 0 || filteredPenalties.length > 0;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="relative flex min-h-[58vh] items-end overflow-hidden border-b border-border">
        <img
          src={cityHero}
          alt={`Vista noturna da cidade ${CITY_NAME}`}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="hero-scrim absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-12 pt-24 sm:px-8 sm:pb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-glow">
            Regulamento Oficial &amp; Código Penal
          </p>
          <h1 className="mt-2 text-6xl font-extrabold uppercase leading-[0.94] tracking-tight text-foreground sm:text-7xl md:text-8xl">
            {CITY_NAME}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground/85 sm:text-lg">
            Todas as regras da cidade explicadas em linguagem direta, com exemplos práticos do que
            pode e do que não pode fazer em cada situação.
          </p>

          <div
            role="tablist"
            aria-label="Alternar entre Regras e Código Penal"
            className="mt-7 inline-flex w-full max-w-md rounded-xl border border-border bg-card/85 p-1.5 backdrop-blur sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "regras"}
              onClick={() => setActiveTab("regras")}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all sm:flex-initial ${
                activeTab === "regras"
                  ? "neon-active bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Regras
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "codigo-penal"}
              onClick={() => setActiveTab("codigo-penal")}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all sm:flex-initial ${
                activeTab === "codigo-penal"
                  ? "neon-active bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Scale className="h-4 w-4" aria-hidden="true" />
              Código Penal
            </button>
          </div>
        </div>
      </header>

      {activeTab === "codigo-penal" ? (
        <main>
          <PenalCodeView query={penalQuery} onQueryChange={setPenalQuery} />
        </main>
      ) : (
        <>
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

          <main className="mx-auto flex max-w-6xl gap-12 px-5 py-10 sm:px-8 lg:py-14">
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
                        ? "bg-primary/20 text-primary-glow"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </aside>

            <div className="min-w-0 flex-1 space-y-14">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={rulesQuery}
                  onChange={(e) => setRulesQuery(e.target.value)}
                  placeholder="Pesquisar nas regras da cidade (ex: RDM, refém, zona segura)..."
                  aria-label="Pesquisar nas regras"
                  className="w-full rounded-xl border border-border bg-card py-3 pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                {rulesQuery && (
                  <button
                    type="button"
                    onClick={() => setRulesQuery("")}
                    aria-label="Limpar pesquisa das regras"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {!hasRulesResults && (
                <div className="rounded-xl border border-border bg-card p-8 text-center">
                  <p className="text-base text-muted-foreground">
                    Nenhuma regra encontrada para &ldquo;{rulesQuery}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => setRulesQuery("")}
                    className="mt-3 rounded-lg bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-accent"
                  >
                    Limpar pesquisa
                  </button>
                </div>
              )}

              {filteredSections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-20">
                  <h2 className="text-3xl font-bold uppercase tracking-wide text-foreground sm:text-4xl">
                    {section.title}
                  </h2>
                  <p className="mt-1.5 text-base text-muted-foreground">{section.subtitle}</p>

                  <div className="mt-6 space-y-4">
                    {section.rules.map((rule) => (
                      <article
                        key={rule.id}
                        className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/45 sm:p-6"
                      >
                        <div className="flex items-baseline gap-3">
                          <span className="font-display text-xl font-bold text-primary-glow">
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

              {filteredPenalties.length > 0 && (
                <section id="punicoes" className="scroll-mt-20">
                  <h2 className="text-3xl font-bold uppercase tracking-wide text-foreground sm:text-4xl">
                    Punições e Advertências
                  </h2>
                  <p className="mt-1.5 text-base text-muted-foreground">
                    Transparência sobre como a equipe aplica penalidades quando alguma regra é
                    quebrada.
                  </p>

                  <div className="mt-6 space-y-3">
                    {filteredPenalties.map((tier) => (
                      <div
                        key={tier.level}
                        className="rounded-xl border border-border bg-card p-5 sm:flex sm:items-start sm:justify-between sm:gap-6"
                      >
                        <div className="sm:w-64 sm:shrink-0">
                          <h3 className="text-xl font-bold tracking-wide text-primary-glow">
                            {tier.level}
                          </h3>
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
              )}
            </div>
          </main>
        </>
      )}

      <footer className="border-t border-border py-10 text-center text-sm text-muted-foreground">
        <p>
          {CITY_NAME} — Regulamento Oficial &amp; Código Penal. Bom senso e respeito vêm sempre em
          primeiro lugar.
        </p>
      </footer>
    </div>
  );
}
