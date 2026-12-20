import { useState } from "react";
import { formatPrice } from "../../utils/format";

const fieldClass =
  "w-full rounded-lg border border-ink/10 bg-white px-3 py-2.5 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/30";

function monthlyPayment(loan, annualRate, years) {
  const n = years * 12;
  if (loan <= 0 || n <= 0) return 0;
  const r = annualRate / 100 / 12;
  if (r === 0) return loan / n; // avoid dividing by zero
  const factor = Math.pow(1 + r, n);
  return (loan * r * factor) / (factor - 1);
}

export default function MortgageCalculator({ price }) {
  const [down, setDown] = useState(20);   // percent
  const [rate, setRate] = useState(12);   // yearly percent
  const [years, setYears] = useState(20);

  const loan = price * (1 - down / 100);
  const monthly = monthlyPayment(loan, Number(rate), Number(years));
  const total = monthly * Number(years) * 12;

  return (
    <section className="rounded-2xl border border-gold/30 bg-white p-6">
      <h2 className="font-display text-2xl">Mortgage calculator</h2>
      <p className="mt-1 text-sm text-ink/60">
        A rough estimate. Real rates and terms depend on your bank.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Down payment: {down}%</span>
          <input
            type="range" min="0" max="80" step="5"
            value={down}
            onChange={(e) => setDown(Number(e.target.value))}
            className="w-full accent-gold"
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1 block font-medium">Interest rate (% / year)</span>
          <input
            type="number" min="0" max="40" step="0.1"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className={fieldClass}
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1 block font-medium">Term (years)</span>
          <input
            type="number" min="1" max="30"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className={fieldClass}
          />
        </label>
      </div>

      <div className="mt-6 grid gap-4 rounded-xl bg-ink p-5 text-white sm:grid-cols-3">
        <div>
          <p className="text-xs text-white/60">Monthly payment</p>
          <p className="font-display text-2xl text-gold">
            {formatPrice(Math.round(monthly), "sale")}
          </p>
        </div>
        <div>
          <p className="text-xs text-white/60">Loan amount</p>
          <p className="font-semibold">{formatPrice(Math.round(loan), "sale")}</p>
        </div>
        <div>
          <p className="text-xs text-white/60">Total to repay</p>
          <p className="font-semibold">{formatPrice(Math.round(total), "sale")}</p>
        </div>
      </div>
    </section>
  );
}