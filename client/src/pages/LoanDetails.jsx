import { Link, Navigate, useParams } from "react-router-dom";
import ContactSection from "../components/home/ContactSection";

const commonDocuments = [
  "PAN Card",
  "Aadhaar Card or other valid identity proof",
  "Address proof",
  "Recent bank statements",
  "Income proof, wherever applicable",
];

const loanDetails = {
  "personal-loan": {
    title: "Personal Loan",
    subtitle: "Financial support for your personal requirements.",
    loanType: "Personal Loan",
    overview:
      "A personal loan may help you manage planned expenses or unexpected financial requirements. Explore available options based on your needs and repayment capacity.",
    benefits: [
      "Financial support for personal requirements",
      "Options for planned and unexpected expenses",
      "Flexible options depending on lender policies",
      "Repayment tenure based on applicable loan terms",
    ],
    eligibility: [
      "Applicant should meet the lender's minimum age requirements",
      "Stable income or a suitable repayment source",
      "Acceptable credit history, as required by the lender",
      "Satisfactory repayment capacity",
    ],
    documents: commonDocuments,
    faqs: [
      {
        question: "What can a personal loan be used for?",
        answer:
          "It may be used for medical expenses, education, travel, weddings and other personal financial requirements, subject to lender terms.",
      },
      {
        question: "Is a personal loan available without collateral?",
        answer:
          "Some personal loans are unsecured, but availability depends on the lender and its eligibility requirements.",
      },
      {
        question: "How much personal loan can I get?",
        answer:
          "The eligible amount depends on your income, repayment capacity, credit profile and the lender's assessment.",
      },
    ],
  },

  "business-loan": {
    title: "Business Loan",
    subtitle: "Explore funding options for your business needs.",
    loanType: "Business Loan",
    overview:
      "A business loan may help entrepreneurs and business owners manage operational expenses, expand their activities or support business growth.",
    benefits: [
      "Support for business expansion",
      "Funding options for working capital",
      "Assistance with operational requirements",
      "Financing options for equipment and machinery",
    ],
    eligibility: [
      "Applicant should meet the lender's eligibility requirements",
      "Business existence and operational details may be required",
      "Business financial records, wherever applicable",
      "Repayment capacity based on business or personal income",
    ],
    documents: [
      "PAN Card and identity proof",
      "Address proof",
      "Business registration documents, wherever applicable",
      "Recent bank statements",
      "Business financial statements or ITR, wherever applicable",
    ],
    faqs: [
      {
        question: "Who can apply for a business loan?",
        answer:
          "Business owners, entrepreneurs and eligible self-employed applicants may explore business loan options subject to lender requirements.",
      },
      {
        question: "What can a business loan be used for?",
        answer:
          "It may support working capital, expansion, equipment purchases and other eligible business expenses.",
      },
      {
        question: "Are business documents required?",
        answer:
          "Lenders may request business registration, financial statements, bank statements and other supporting documents.",
      },
    ],
  },

  "home-loan": {
    title: "Home Loan",
    subtitle: "Explore financing options for your dream home.",
    loanType: "Home Loan",
    overview:
      "A home loan may provide financial assistance for purchasing, constructing or improving a residential property, subject to the lender's terms and eligibility criteria.",
    benefits: [
      "Financing options for purchasing a home",
      "Support for eligible home construction",
      "Options for home improvement and renovation",
      "Repayment tenure according to lender policies",
    ],
    eligibility: [
      "Applicant should meet the lender's age requirements",
      "Stable income and repayment capacity",
      "Property should meet lender requirements",
      "Credit history and financial assessment",
    ],
    documents: [
      "PAN Card and identity proof",
      "Address proof",
      "Recent salary slips or income proof",
      "Bank statements and ITR, wherever applicable",
      "Property documents and sale agreement, wherever applicable",
    ],
    faqs: [
      {
        question: "What can a home loan be used for?",
        answer:
          "Home loans may be available for purchasing or constructing a residential property and other eligible housing purposes.",
      },
      {
        question: "Is property verification required?",
        answer:
          "Lenders generally conduct property-related legal and technical checks according to their policies.",
      },
      {
        question: "How is home loan eligibility calculated?",
        answer:
          "It may depend on income, existing obligations, credit profile, property value and lender policies.",
      },
    ],
  },

  other: {
    title: "Other Loan Services",
    subtitle: "Discuss your financial requirements with our team.",
    loanType: "Other",
    overview:
      "Have a financial requirement that does not fit into the categories above? Share your requirement with our team so we can discuss potentially relevant financing options.",
    benefits: [
      "Discuss different financing requirements",
      "Explore potentially relevant loan categories",
      "Get guidance on possible financing options",
      "Understand the next steps for your enquiry",
    ],
    eligibility: [
      "Requirements depend on the selected financing product",
      "Applicant must meet the relevant lender's criteria",
      "Income and repayment capacity may be assessed",
      "Additional requirements may apply depending on the loan",
    ],
    documents: commonDocuments,
    faqs: [
      {
        question: "Can I enquire about a different type of loan?",
        answer:
          "Yes. Select Other Loan Services in the enquiry form and describe your requirement when our team contacts you.",
      },
      {
        question: "Will every loan requirement be eligible?",
        answer:
          "Eligibility depends on the financing product, lender policies and applicant assessment.",
      },
      {
        question: "How can I discuss my requirement?",
        answer:
          "Submit the enquiry form with your contact details and our team can discuss the relevant next steps.",
      },
    ],
  },
};

const relatedLoanServices = [
  {
    slug: "personal-loan",
    title: "Personal Loan",
    description: "Financing options for personal expenses and planned requirements.",
    number: "01",
  },
  {
    slug: "business-loan",
    title: "Business Loan",
    description: "Funding options for business operations and expansion.",
    number: "02",
  },
  {
    slug: "home-loan",
    title: "Home Loan",
    description: "Financing options for purchasing or constructing a home.",
    number: "03",
  },
  {
    slug: "other",
    title: "Other Loan Services",
    description: "Discuss your financial requirements with our team.",
    number: "04",
  },
];

/* ---------- NEW: content used by the redesigned sections ---------- */

// TODO: replace the values below with your real, verifiable figures
// before publishing. Set trustStats to [] to hide the strip.
const trustStats = [
  { value: "[X,000+]", label: "Customers helped" },
  { value: "[XX+]", label: "Lender partners" },
  { value: "[X] yrs", label: "Industry experience" },
  { value: "[XX hrs]", label: "Typical callback time" },
];

const heroPoints = [
  "Free consultation",
  "Multiple lender options",
  "Quick callback from our team",
];

const processSteps = [
  { title: "Enquire", text: "Share your basic details and funding need." },
  { title: "Document check", text: "Our team reviews your papers and guides you." },
  { title: "Lender match", text: "We shortlist lenders that suit your profile." },
  {
    title: "Approval and disbursal",
    text: "The lender decides; funds are released on approval.",
  },
];

// Icons are picked by benefit position, so the benefits data stays unchanged.
const iconProps = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const benefitIcons = [
  <svg key="growth" {...iconProps}>
    <path d="M3 17l6-6 4 4 8-8" />
    <path d="M15 7h6v6" />
  </svg>,
  <svg key="wallet" {...iconProps}>
    <rect x="3" y="6" width="18" height="13" rx="2" />
    <path d="M3 10h18M16 14h2" />
  </svg>,
  <svg key="gear" {...iconProps}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
  </svg>,
  <svg key="factory" {...iconProps}>
    <path d="M3 20h18M5 20V9l5 3V9l5 3V5h4v15" />
  </svg>,
];

function InfoSection({ eyebrow, title, items }) {
  return (
    <section>
      <p className="text-xs font-bold tracking-[0.16em] text-amber-700">
        {eyebrow}
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#102b4e] sm:text-3xl">
        {title}
      </h2>

      <div className="mt-5 space-y-3">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-800">
              ✓
            </span>

            <p className="text-sm leading-6 text-slate-700 sm:text-base">
              {item}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function LoanDetails() {
  const { slug } = useParams();
  const loan = loanDetails[slug];

  if (!loan) {
    return <Navigate to="/loans" replace />;
  }

  const otherLoans = relatedLoanServices.filter(
    (service) => service.slug !== slug
  );

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#102b4e] py-10 sm:py-14 lg:py-16">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:px-8">
          <div>
            <Link
              to="/loans"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-amber-300"
            >
              ← Back to Loan Services
            </Link>

            <p className="mt-8 text-xs font-bold tracking-[0.2em] text-amber-300">
              AK SKY FINANCE
            </p>

            <h1 className="mt-2 text-4xl font-extrabold leading-tight text-white sm:text-6xl">
              {loan.title}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
              {loan.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#loan-enquiry"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-[#102b4e] transition hover:bg-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Enquire Now →
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-sm text-slate-200">
              {heroPoints.map((point) => (
                <li key={point}>✓ {point}</li>
              ))}
            </ul>
          </div>

          {/* Quick enquiry card: scrolls to your existing enquiry form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
            <h2 className="text-2xl font-bold text-[#102b4e]">
              Get a free callback
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Tell us about your {loan.title.toLowerCase()} requirement and our
              team will reach out to you.
            </p>

            <ul className="mt-5 space-y-3">
              {["Share your details", "We review your requirement", "Our team calls you back"].map(
                (step, index) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-800">
                      {index + 1}
                    </span>
                    <span className="text-sm text-slate-700">{step}</span>
                  </li>
                )
              )}
            </ul>

            <a
              href="#loan-enquiry"
              className="mt-6 flex w-full items-center justify-center rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-[#102b4e] transition hover:bg-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
            >
              Request Callback
            </a>

            <p className="mt-3 text-xs leading-5 text-slate-500">
              Your details stay private and are used only to contact you.
            </p>
          </div>
        </div>
      </section>

      {/* Trust stats */}
      {trustStats.length > 0 && (
        <section className="border-b border-slate-200 bg-slate-100">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-8 text-center lg:grid-cols-4 lg:px-8">
            {trustStats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-extrabold text-[#102b4e] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Overview + Benefits */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.16em] text-amber-700">
              LOAN OVERVIEW
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#102b4e] sm:text-4xl">
              About {loan.title}
            </h2>

            <p className="mt-3 text-base leading-8 text-slate-600 sm:text-lg">
              {loan.overview}
            </p>
          </div>

          <p className="mt-10 text-xs font-bold tracking-[0.16em] text-amber-700">
            WHY EXPLORE THIS OPTION
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#102b4e] sm:text-3xl">
            Key Benefits
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {loan.benefits.map((benefit, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                  {benefitIcons[index % benefitIcons.length]}
                </span>

                <p className="mt-4 text-base font-semibold leading-7 text-[#102b4e]">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-slate-50 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-xs font-bold tracking-[0.16em] text-amber-700">
            SIMPLE PROCESS
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#102b4e] sm:text-3xl">
            How It Works
          </h2>

          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="text-4xl font-extrabold text-amber-400">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-2 text-lg font-bold text-[#102b4e]">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Eligibility and Documents */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-2 lg:px-8">
          <InfoSection
            eyebrow="BEFORE YOU APPLY"
            title="Eligibility Criteria"
            items={loan.eligibility}
          />

          <InfoSection
            eyebrow="DOCUMENT CHECKLIST"
            title="Documents Required"
            items={loan.documents}
          />
        </div>

        <div className="mx-auto mt-6 max-w-7xl px-5 lg:px-8">
          <p className="text-sm leading-6 text-slate-600">
            This is an indicative checklist. Actual eligibility and document
            requirements depend on the lender and loan product.
          </p>
        </div>
      </section>

      {/* Closing CTA banner */}
      <section className="bg-white pb-10 sm:pb-14">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#102b4e] px-6 py-10 sm:px-12 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Ready to explore your {loan.title.toLowerCase()} options?
              </h2>
              <p className="mt-2 text-base text-slate-200">
                Talk to an AK Sky Finance expert today. No obligation.
              </p>
            </div>

            <a
              href="#loan-enquiry"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-[#102b4e] transition hover:bg-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Enquire Now →
            </a>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-slate-50 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-xs font-bold tracking-[0.16em] text-amber-700">
              GOT QUESTIONS?
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#102b4e] sm:text-4xl">
              Frequently Asked Questions
            </h2>

            <div className="mt-6 space-y-3">
              {loan.faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-[#102b4e]">
                    {faq.question}

                    <span className="text-2xl text-amber-700 transition group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-xs font-bold tracking-[0.16em] text-amber-700">
            EXPLORE MORE
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#102b4e] sm:text-3xl">
            Explore Other Loan Services
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherLoans.map((service) => (
              <Link
                key={service.slug}
                to={`/loan-services/${service.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#102b4e]/5 text-sm font-bold text-[#102b4e]">
                    {service.number}
                  </span>

                  <span className="text-xs font-bold text-slate-400">
                    AK SKY FINANCE
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-[#102b4e]">
                  {service.title}
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {service.description}
                </p>

                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-amber-800 transition-all group-hover:gap-3">
                  Explore Service →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-slate-50 py-6">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-sm leading-6 text-slate-600">
            Loan availability, eligibility, interest rates, charges,
            documentation, terms and approval are subject to the respective
            lender's policies and assessment. Submitting an enquiry does not
            guarantee loan approval.
          </p>
        </div>
      </section>

      {/* Existing Enquiry Form */}
      <div id="loan-enquiry">
        <ContactSection
          key={loan.loanType}
          defaultLoanType={loan.loanType}
        />
      </div>
    </>
  );
}