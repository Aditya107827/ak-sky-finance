
import { useMemo, useState } from "react";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function EmiCalculator() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(12);
  const [tenure, setTenure] = useState(5);

  const result = useMemo(() => {
    const principal = Number(loanAmount);
    const monthlyRate = Number(interestRate) / 1200;
    const months = Number(tenure) * 12;

    const emi =
      monthlyRate === 0
        ? principal / months
        : (principal *
          monthlyRate *
          Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayment = emi * months;

    return {
      emi,
      totalPayment,
      totalInterest: totalPayment - principal,
    };
  }, [loanAmount, interestRate, tenure]);

  const inputClass =
    "mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#102b4e] outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-100";

  return (
    <section
      id="emi-calculator"
      className="bg-slate-50 px-3 py-8 sm:px-6 sm:py-14"
    >
      <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-2 lg:items-center lg:gap-9">

        {/* Calculator Inputs */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
            EMI Calculator
          </p>

          <h2 className="mt-2 text-xl font-bold tracking-tight text-[#102b4e] sm:text-3xl">
            Plan Your Loan Before You Apply
          </h2>

          <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600">
            Estimate your monthly instalment by adjusting the loan amount,
            interest rate and repayment period.
          </p>

          <div className="mt-4 space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:mt-6 sm:space-y-5 sm:rounded-2xl sm:p-6">

            {/* Loan Amount */}
            <div>
              <label
                htmlFor="loanAmount"
                className="text-sm font-semibold text-slate-700"
              >
                Loan Amount (₹)
              </label>

              <input
                id="loanAmount"
                type="number"
                min="10000"
                max="10000000"
                step="10000"
                value={loanAmount}
                onChange={(e) =>
                  setLoanAmount(
                    Math.min(
                      10000000,
                      Math.max(10000, Number(e.target.value) || 10000)
                    )
                  )
                }
                className={inputClass}
              />

              <input
                aria-label="Adjust loan amount"
                type="range"
                min="10000"
                max="10000000"
                step="10000"
                value={loanAmount}
                onChange={(e) =>
                  setLoanAmount(Number(e.target.value))
                }
                className="mt-3 w-full cursor-pointer accent-amber-600"
              />

              <div className="mt-1 flex justify-between text-[11px] text-slate-500">
                <span>₹10,000</span>
                <span>₹1 Crore</span>
              </div>
            </div>

            {/* Interest Rate */}
            <div>
              <label
                htmlFor="interestRate"
                className="text-sm font-semibold text-slate-700"
              >
                Annual Interest Rate (%)
              </label>

              <input
                id="interestRate"
                type="number"
                min="0"
                max="36"
                step="0.25"
                value={interestRate}
                onChange={(e) =>
                  setInterestRate(
                    Math.min(
                      36,
                      Math.max(0, Number(e.target.value) || 0)
                    )
                  )
                }
                className={inputClass}
              />

              <input
                aria-label="Adjust annual interest rate"
                type="range"
                min="0"
                max="36"
                step="0.25"
                value={interestRate}
                onChange={(e) =>
                  setInterestRate(Number(e.target.value))
                }
                className="mt-3 w-full cursor-pointer accent-amber-600"
              />

              <div className="mt-1 flex justify-between text-[11px] text-slate-500">
                <span>0%</span>
                <span>36%</span>
              </div>
            </div>

            {/* Loan Tenure */}
            <div>
              <label
                htmlFor="tenure"
                className="text-sm font-semibold text-slate-700"
              >
                Loan Tenure (Years)
              </label>

              <select
                id="tenure"
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className={inputClass}
              >
                {[1, 2, 3, 4, 5, 7, 10, 15, 20, 25, 30].map(
                  (year) => (
                    <option key={year} value={year}>
                      {year} {year === 1 ? "Year" : "Years"}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>
        </div>

        {/* EMI Result Card */}
        <div className="rounded-xl bg-[#102b4e] p-5 text-white shadow-lg sm:rounded-2xl sm:p-7">

          <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">
            Your Estimated EMI
          </p>

          <div className="mt-4 flex flex-wrap items-baseline gap-2">
            <p className="text-2xl font-bold sm:text-4xl">
              {formatCurrency(result.emi)}
            </p>

            <span className="text-sm text-slate-300">
              / month
            </span>
          </div>

          <div className="my-4 h-px bg-white/15 sm:my-6" />

          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-slate-300">
                Principal Amount
              </span>

              <span className="text-sm font-semibold">
                {formatCurrency(loanAmount)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-slate-300">
                Total Interest
              </span>

              <span className="text-sm font-semibold text-amber-300">
                {formatCurrency(result.totalInterest)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-slate-300">
                Total Repayment
              </span>

              <span className="text-sm font-semibold">
                {formatCurrency(result.totalPayment)}
              </span>
            </div>
          </div>

          <a
            href="/#contact"
            className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-amber-400 px-5 py-3 text-sm font-bold text-[#102b4e] transition hover:bg-amber-300 sm:mt-7 sm:rounded-xl"
          >
            Enquire About a Loan
          </a>

          <p className="mt-4 text-[11px] leading-5 text-slate-300">
            This is an estimate for planning purposes only. Actual EMI,
            rates, fees and loan terms depend on the lender and your
            eligibility.
          </p>
        </div>
      </div>
    </section>
  );
}
