// Highlights use only claims already on your site (Lucknow office, three loan
// categories, guidance on next steps). Edit freely, but keep them verifiable.
const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const highlights = [
  {
    title: "Local team in Lucknow",
    text: "Speak with people who understand your requirements.",
    icon: (
      <svg {...iconProps}>
        <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Personal, business and home loans",
    text: "Explore the loan category that fits your need.",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18" />
      </svg>
    ),
  },
  {
    title: "Guidance on next steps",
    text: "Understand eligibility, documents and the process.",
    icon: (
      <svg {...iconProps}>
        <path d="M9 11l3 3 8-8" />
        <path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h8" />
      </svg>
    ),
  },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#102b4e]"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-amber-300/20"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-10 sm:py-14 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-16">
        {/* Hero content */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-amber-300"
            />
            <span className="text-xs font-semibold tracking-wide text-amber-200 sm:text-sm">
              LOAN SERVICES · LUCKNOW
            </span>
          </div>

          <h1 className="mt-7 max-w-2xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl [text-wrap:balance]">
            Find the Right Loan for Your{" "}
            <span className="text-amber-300">Next Step.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
            Explore personal, business and home loan options. Share your
            requirements with our team and get guidance on the next steps.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#loans"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-300 px-6 py-4 font-bold text-[#102b4e] transition hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
            >
              Explore Loan Options
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-4 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Talk to Our Team
            </a>
          </div>

          {/* The full disclaimer stays in the footer; this is a short reminder. */}
          <p className="mt-6 max-w-lg text-sm leading-6 text-slate-300">
            Loan approval depends on the lender and is not guaranteed.
          </p>
        </div>

        {/* Right-side card */}
        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute inset-6 rounded-full bg-amber-300/10 blur-3xl" />

          <div className="relative rounded-3xl border border-white/15 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-sm sm:p-8">
            <p className="text-sm text-slate-200">Why talk to us</p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Plan with clarity.
            </h2>

            <ul className="mt-7 space-y-4">
              {highlights.map((item) => (
                <li
                  key={item.title}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-300 text-[#102b4e]">
                    {item.icon}
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-200">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="mt-6 flex items-center justify-between rounded-2xl bg-white p-5 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
            >
              <div>
                <p className="text-sm text-slate-600">Have a question?</p>
                <p className="mt-1 font-bold text-[#102b4e]">
                  Contact AK Sky Finance
                </p>
              </div>
              <span
                aria-hidden="true"
                className="text-xl font-bold text-amber-700"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}