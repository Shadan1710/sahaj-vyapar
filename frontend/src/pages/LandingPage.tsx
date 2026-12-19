import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function LandingPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-10">
      <section className="bg-surface rounded-card shadow-sm p-6 sm:p-10 border border-black/5">
        <p className="text-accent font-medium text-sm mb-2">{t("tagline")}</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-4">{t("appName")}</h1>
        <p className="text-ink/90 max-w-2xl mb-6">{t("landing.problem")}</p>
        <Link
          to="/analyse"
          className="inline-flex items-center justify-center touch-target px-6 py-3 rounded-card bg-primary text-white font-medium hover:opacity-95"
        >
          {t("cta.start")}
        </Link>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">{t("landing.howTitle")}</h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          {[t("landing.step1"), t("landing.step2"), t("landing.step3")].map((step, i) => (
            <li key={i} className="bg-surface rounded-card p-5 border border-black/5 shadow-sm">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white text-sm font-bold mb-3">
                {i + 1}
              </span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-primary/5 rounded-card p-6 border border-primary/10">
        <h2 className="font-semibold text-primary mb-2">Scheme credit</h2>
        <p className="text-sm text-ink/80">
          Beneficiary margin ~10%. Channelising agency funds ~90%. Micro Finance up to ₹1,40,000.
          Term Loan ₹1,40,000 to ₹50,00,000.{" "}
          <span className="text-muted">({t("calculated")} from scheme rules)</span>
        </p>
      </section>
    </div>
  );
}
