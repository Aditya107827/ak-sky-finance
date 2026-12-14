
import LoanServices from "../components/home/LoanServices";

const loanDetails = [
  {
    title: "Personal Loan",
    description:
      "Explore personal financing options for planned expenses, emergencies and other eligible needs.",
    points: [
      "Flexible loan amount options",
      "Repayment tenure based on lender terms",
      "Eligibility-based interest rates",
    ],
  },
  {
    title: "Business Loan",
    description:
      "Explore financing options for business expansion, working capital and business-related expenses.",
    points: [
      "Options for eligible businesses",
      "Financing based on business requirements",
      "Lender-specific documentation",
    ],
  },
  {
    title: "Home Loan",
    description:
      "Explore financing options for purchasing or constructing a home, subject to lender eligibility.",
    points: [
      "Home purchase financing",
      "Longer repayment tenure options",
      "Terms based on lender assessment",
    ],
  },
  {
    title: "Other Loan Services",
    description:
      "Tell us what type of financing you need so we can guide you toward potentially suitable options.",
    points: [
      "Loan requirement discussion",
      "Document guidance",
      "Application process assistance",
    ],
  },
];

export default function Loans() {
  return (
    <main>
      <section className="bg-[#102b4e] px-4 py-16 text-white sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
            Loan Solutions
          </p>

          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Explore Financing Options for Your Needs
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-slate-300">
            Understand available loan categories and submit an enquiry to
            discuss your requirements. Final approval and terms are determined
            by the respective lender.
          </p>

          <a
            href="#loan-options"
            className="mt-8 inline-flex rounded-xl bg-amber-400 px-6 py-3 font-bold text-[#102b4e] transition hover:bg-amber-300"
          >
            Explore Loan Options
          </a>
        </div>
      </section>

      <section
        id="loan-options"
        className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2">
            {loanDetails.map((loan) => (
              <article
                key={loan.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg sm:p-8"
              >
                <h2 className="text-2xl font-bold text-[#102b4e]">
                  {loan.title}
                </h2>

                <p className="mt-4 leading-7 text-slate-600">
                  {loan.description}
                </p>

                <ul className="mt-5 space-y-3">
                  {loan.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-slate-700"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1 font-bold text-amber-600"
                      >
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="/#contact"
                  className="mt-7 inline-flex font-bold text-amber-700 hover:text-amber-800"
                >
                  Enquire Now →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
