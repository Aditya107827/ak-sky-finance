import { Link } from "react-router-dom";
import SectionHeading from "../common/SectionHeading";

const loanServices = [
  {
    number: "01",
    title: "Personal Loan",
    slug: "personal-loan",
    description:
      "Explore financing options for personal expenses and planned purchases.",
    icon: "user",
  },
  {
    number: "02",
    title: "Business Loan",
    slug: "business-loan",
    description:
      "Explore funding options for business needs and growth plans.",
    icon: "briefcase",
  },
  {
    number: "03",
    title: "Home Loan",
    slug: "home-loan",
    description:
      "Understand financing options for purchasing or building a home.",
    icon: "home",
  },
  {
    number: "04",
    title: "Other Loan Services",
    slug: "other",
    description:
      "Discuss your financial requirements with our team to explore relevant options.",
    icon: "layers",
  },
];

function LoanIcon({ type }) {
  const iconPaths = {
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" />
      </>
    ),
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v12h14V9M9 21v-7h6v7" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
    >
      {iconPaths[type]}
    </svg>
  );
}

export default function LoanServices() {
  return (
    <section id="loans" className="bg-slate-50 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="OUR LOAN SERVICES"
          title="Explore Loan Options for Your Needs"
          description="Every financial requirement is different. Explore our service categories and connect with our team to understand the relevant options."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {loanServices.map((service) => (
            <Link
              key={service.number}
              to={`/loan-services/${service.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl hover:shadow-slate-900/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#102b4e]/5 text-[#102b4e] transition group-hover:bg-amber-300/20 group-hover:text-amber-800">
                  <LoanIcon type={service.icon} />
                </div>

                {/* Darker than before (slate-300 was too faint to read) */}
                <span className="text-sm font-bold text-slate-500">
                  {service.number}
                </span>
              </div>

              <h3 className="mt-6 text-lg font-bold text-[#102b4e]">
                {service.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                {service.description}
              </p>

              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-amber-800 transition-all group-hover:gap-3">
                View Details
                <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-8 text-center text-sm leading-6 text-slate-600">
          Availability, eligibility, terms and approval are subject to the
          relevant lender's policies and assessment.
        </p>
      </div>
    </section>
  );
}