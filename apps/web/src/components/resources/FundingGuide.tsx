import { fundingGuide } from "@/content/funding-guide";

/** Reference notes from the Funding Essentials session. */
export function FundingGuide() {
  const g = fundingGuide;
  return (
    <section id="funding-essentials" aria-labelledby="funding-title" className="scroll-mt-24 border-t border-ink pt-8">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="funding-title" className="text-heading font-medium tracking-[-0.02em]">
            Funding essentials
          </h2>
          <p className="mt-2 max-w-xs text-muted">
            Notes on raising money for an early-stage startup. {g.source}
          </p>
        </div>

        <div className="space-y-16 lg:col-span-8">
          {/* Terms */}
          <div>
            <h3 className="text-xl font-medium">Terms every founder should know</h3>
            <dl className="mt-4">
              {g.terms.map((t) => (
                <div key={t.term} className="grid gap-1 border-t border-ink/15 py-4 sm:grid-cols-[12rem_1fr] sm:gap-8">
                  <dt className="font-medium">{t.term}</dt>
                  <dd className="text-muted">{t.meaning}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Sources */}
          <div>
            <h3 className="text-xl font-medium">Where early-stage money comes from</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[36rem] text-left">
                <thead className="text-sm text-muted">
                  <tr>
                    <th scope="col" className="pb-2 pr-4 font-normal">Source</th>
                    <th scope="col" className="pb-2 pr-4 font-normal">Typical stage</th>
                    <th scope="col" className="pb-2 font-normal">Points to note</th>
                  </tr>
                </thead>
                <tbody>
                  {g.sources.map((s) => (
                    <tr key={s.source} className="border-t border-ink/15 align-top">
                      <th scope="row" className="py-4 pr-4 font-medium">{s.source}</th>
                      <td className="py-4 pr-4 text-muted">{s.stage}</td>
                      <td className="py-4 text-muted">{s.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Dilution example */}
          <div>
            <h3 className="text-xl font-medium">How dilution works: an example</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[36rem] text-left">
                <thead className="text-sm text-muted">
                  <tr>
                    <th scope="col" className="pb-2 pr-4 font-normal">Stage</th>
                    <th scope="col" className="pb-2 pr-4 font-normal">Investment</th>
                    <th scope="col" className="pb-2 pr-4 font-normal">Post-money</th>
                    <th scope="col" className="pb-2 pr-4 font-normal">Investors</th>
                    <th scope="col" className="pb-2 font-normal">Founders</th>
                  </tr>
                </thead>
                <tbody>
                  {g.example.rows.map((r) => (
                    <tr key={r.stage} className="border-t border-ink/15 align-top">
                      <th scope="row" className="py-4 pr-4 font-medium">{r.stage}</th>
                      <td className="py-4 pr-4 text-muted">{r.investment}</td>
                      <td className="py-4 pr-4 text-muted">{r.postMoney}</td>
                      <td className="py-4 pr-4 text-muted">{r.investors}</td>
                      <td className="py-4 font-medium">{r.founders}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-muted">{g.example.note}</p>
          </div>

          {/* Checklist */}
          <div>
            <h3 className="text-xl font-medium">What to have ready before you meet an investor</h3>
            <dl className="mt-4">
              {g.checklist.map((c) => (
                <div key={c.area} className="grid gap-1 border-t border-ink/15 py-4 sm:grid-cols-[12rem_1fr] sm:gap-8">
                  <dt className="font-medium">{c.area}</dt>
                  <dd className="text-muted">{c.ready}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Mistakes */}
          <div>
            <h3 className="text-xl font-medium">Common mistakes</h3>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {g.mistakes.map((m) => (
                <li key={m.title} className="border-t border-ink/15 py-4">
                  <p className="font-medium">{m.title}</p>
                  <p className="mt-1 text-muted">{m.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
