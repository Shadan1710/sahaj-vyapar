import { useTranslation } from "react-i18next";

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-primary">{t("nav.about")}</h1>
      <section className="bg-surface rounded-card p-6 border border-black/5">
        <h2 className="font-semibold mb-3">Why Sahaj Vyapar</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b">
                <th className="py-2 pr-4">Capability</th>
                <th className="py-2 pr-4">JanSamarth</th>
                <th className="py-2 pr-4">PMEGP</th>
                <th className="py-2">Sahaj Vyapar</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Local competitor analysis", "—", "—", "Yes"],
                ["SWOT", "—", "—", "Yes"],
                ["Feasibility score", "—", "Partial", "Yes"],
                ["Pricing / break-even", "—", "—", "Yes"],
                ["Local-language voice", "—", "—", "Yes"],
              ].map((row) => (
                <tr key={row[0]} className="border-b border-black/5">
                  {row.map((cell) => (
                    <td key={cell} className="py-2 pr-4">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="bg-surface rounded-card p-6 border border-black/5">
        <h2 className="font-semibold mb-2">Team</h2>
        <p>Shadan Ali, S Mohammed Kaif, Charan K C, Pawan Reddy</p>
        <p className="text-sm text-muted mt-2">Guide: Dr. Mohammed Khurram, Dept. of CSE, BMSIT&M, 2026-27</p>
      </section>
      <section className="text-sm text-muted">
        <p>SDGs: 1, 5, 8, 9, 10</p>
        <p className="mt-2">References: financialservices.gov.in, kviconline.gov.in, bhashini.gov.in, openstreetmap.org, sdgs.un.org/goals</p>
      </section>
    </div>
  );
}
