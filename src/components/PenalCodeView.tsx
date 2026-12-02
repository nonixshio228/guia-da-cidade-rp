import { Search, X } from "lucide-react";
import { PENAL_CODE_ARTICLES, PENAL_CODE_INTRO } from "@/data/penal-code";

interface PenalCodeViewProps {
  query: string;
  onQueryChange: (value: string) => void;
}

export function PenalCodeView({ query, onQueryChange }: PenalCodeViewProps) {
  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? PENAL_CODE_ARTICLES.filter((item) =>
        `${item.article} ${item.crime} ${item.sentence} ${item.fine} ${item.notes}`
          .toLowerCase()
          .includes(normalized),
      )
    : PENAL_CODE_ARTICLES;

  return (
    <section id="codigo-penal" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold uppercase tracking-wide text-foreground sm:text-4xl">
            Código Penal
          </h2>
          <p className="mt-2 text-base leading-relaxed text-muted-foreground">{PENAL_CODE_INTRO}</p>
        </div>

        <div className="relative w-full sm:w-80">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Pesquisar no Código Penal..."
            aria-label="Pesquisar no Código Penal"
            className="w-full rounded-lg border border-border bg-card py-2.5 pl-10 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange("")}
              aria-label="Limpar pesquisa do Código Penal"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-xl border border-border bg-card p-8 text-center">
          <p className="text-base text-muted-foreground">
            Nenhum artigo encontrado para &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => onQueryChange("")}
            className="mt-3 rounded-lg bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-accent"
          >
            Limpar pesquisa
          </button>
        </div>
      ) : (
        <>
          <div className="mt-8 hidden overflow-hidden rounded-xl border border-border bg-card md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-elevated text-xs uppercase tracking-wider text-primary">
                  <th className="px-5 py-3.5 font-semibold">Artigo</th>
                  <th className="px-5 py-3.5 font-semibold">Infração</th>
                  <th className="px-5 py-3.5 font-semibold">Pena</th>
                  <th className="px-5 py-3.5 font-semibold">Multa</th>
                  <th className="px-5 py-3.5 font-semibold">Observações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((item) => (
                  <tr key={item.article} className="transition-colors hover:bg-accent/35">
                    <td className="whitespace-nowrap px-5 py-4 font-display text-base font-bold text-primary">
                      {item.article}
                    </td>
                    <td className="px-5 py-4 font-semibold text-card-foreground">{item.crime}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-card-foreground/90">
                      {item.sentence}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-primary-glow">
                      {item.fine}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-muted-foreground">
                      {item.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 space-y-3 md:hidden">
            {filtered.map((item) => (
              <article
                key={item.article}
                className="rounded-xl border border-border bg-card p-4"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-lg font-bold text-primary">
                    {item.article}
                  </span>
                  <span className="text-sm font-semibold text-primary-glow">{item.fine}</span>
                </div>
                <h3 className="mt-1 text-xl font-bold tracking-wide text-card-foreground">
                  {item.crime}
                </h3>
                <p className="mt-2 text-sm text-card-foreground/90">
                  <span className="font-semibold text-muted-foreground">Pena: </span>
                  {item.sentence}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.notes}</p>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}