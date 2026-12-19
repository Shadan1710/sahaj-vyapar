import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { classifyLoan } from "@/lib/loanClassifier";
import { formatINR } from "@/lib/format";

const CATEGORIES = [
  { key: "grocery", label: "Grocery" },
  { key: "tailoring", label: "Tailoring" },
  { key: "dairy", label: "Dairy" },
  { key: "poultry", label: "Poultry" },
  { key: "tea_stall", label: "Tea stall" },
  { key: "vegetable_vendor", label: "Vegetable vendor" },
  { key: "repair_shop", label: "Repair shop" },
  { key: "general_stall", label: "General stall" },
];

export function AnalysePage() {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const [stateName, setStateName] = useState("Karnataka");
  const [district, setDistrict] = useState("Bengaluru Rural");
  const [village, setVillage] = useState("");
  const [margin, setMargin] = useState(20000);
  const [category, setCategory] = useState("grocery");

  const classification = useMemo(() => {
    try {
      return classifyLoan(margin);
    } catch {
      return null;
    }
  }, [margin]);

  const loanLabel =
    classification?.loanType === "MICRO_FINANCE"
      ? t("loan.micro")
      : classification?.loanType === "TERM_LOAN"
        ? t("loan.term")
        : t("loan.out");

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="h-2 bg-black/5 rounded-full overflow-hidden">
        <div className="h-full bg-primary transition-all" style={{ width: `${((step + 1) / 4) * 100}%` }} />
      </div>

      {step === 0 && (
        <div className="bg-surface rounded-card p-6 border border-black/5 space-y-4">
          <h1 className="text-xl font-semibold">{t("wizard.location")}</h1>
          <label className="block text-sm">
            State
            <input className="mt-1 w-full border rounded-lg px-3 py-3" value={stateName} onChange={(e) => setStateName(e.target.value)} />
          </label>
          <label className="block text-sm">
            District
            <input className="mt-1 w-full border rounded-lg px-3 py-3" value={district} onChange={(e) => setDistrict(e.target.value)} />
          </label>
          <label className="block text-sm">
            Village / town
            <input className="mt-1 w-full border rounded-lg px-3 py-3" value={village} onChange={(e) => setVillage(e.target.value)} placeholder="Optional" />
          </label>
        </div>
      )}

      {step === 1 && (
        <div className="bg-surface rounded-card p-6 border border-black/5 space-y-4">
          <h1 className="text-xl font-semibold">{t("wizard.capital")}</h1>
          <input type="number" min={1} className="w-full text-2xl border rounded-lg px-3 py-3" value={margin} onChange={(e) => setMargin(Number(e.target.value))} />
          <div className="flex flex-wrap gap-2">
            {[10000, 20000, 50000, 100000].map((v) => (
              <button key={v} type="button" className="px-3 py-2 rounded-lg bg-primary/10 text-primary text-sm" onClick={() => setMargin(v)}>
                {formatINR(v)}
              </button>
            ))}
          </div>
          {classification && (
            <div className="text-sm space-y-1 bg-primary/5 rounded-lg p-3">
              <p>
                Project cost: <strong>{formatINR(classification.projectCost)}</strong>{" "}
                <span className="text-muted">({t("calculated")})</span>
              </p>
              <p>
                Loan: <strong>{formatINR(classification.loanAmount)}</strong>
              </p>
              <p>
                Type: <strong>{loanLabel}</strong>
              </p>
            </div>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="bg-surface rounded-card p-6 border border-black/5 space-y-4">
          <h1 className="text-xl font-semibold">{t("wizard.category")}</h1>
          <div className="grid grid-cols-2 gap-3">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setCategory(c.key)}
                className={`touch-target rounded-card border p-4 text-left ${
                  category === c.key ? "border-primary bg-primary/5" : "border-black/10"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="bg-surface rounded-card p-6 border border-black/5 space-y-3">
          <h1 className="text-xl font-semibold">{t("wizard.review")}</h1>
          <p>
            {stateName} / {district} {village && `/ ${village}`}
          </p>
          <p>
            Margin: {formatINR(margin)} → Loan {classification ? formatINR(classification.loanAmount) : "—"} ({loanLabel})
          </p>
          <p>Category: {category}</p>
        </div>
      )}

      <div className="flex justify-between gap-3">
        <button type="button" disabled={step === 0} onClick={() => setStep((s) => s - 1)} className="touch-target px-5 rounded-card border border-black/10 disabled:opacity-40">
          {t("wizard.back")}
        </button>
        {step < 3 ? (
          <button type="button" onClick={() => setStep((s) => s + 1)} className="touch-target px-5 rounded-card bg-primary text-white">
            {t("wizard.next")}
          </button>
        ) : (
          <button type="button" className="touch-target px-5 rounded-card bg-accent text-ink font-medium" onClick={() => alert("Connect backend POST /api/analyses for full pipeline.")}>
            {t("wizard.submit")}
          </button>
        )}
      </div>
    </div>
  );
}
