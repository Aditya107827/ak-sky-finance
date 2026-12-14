import SectionHeading from "../common/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Share Your Requirements",
    description:
      "Tell us which type of loan you are exploring and share the basic details needed for an initial enquiry.",
  },
  {
    number: "02",
    title: "Discuss Available Options",
    description:
      "Our team can help you understand relevant loan options, eligibility requirements and the next steps.",
  },
  {
    number: "03",
    title: "Proceed with the Application",
    description:
      "If you choose to proceed, the application follows the relevant lender's process and requirements.",
  },
];

export default function HowItWorks() {
  return (
    <section id="about" className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="HOW IT WORKS"
          title="A Clearer Way to Explore Loan Options"
          description="Understand the process, discuss your requirements and take the next step with clear information."
        />

        <ol className="relative mt-10 grid gap-8 md:grid-cols-3 md:gap-8">
          {/* Connector line on desktop (centered on the 56px number tiles) */}
          <div
            aria-hidden="true"
            className="absolute left-[16.66%] right-[16.66%] top-7 hidden border-t-2 border-dashed border-amber-400 md:block"
          />

          {steps.map((step) => (
            <li key={step.number} className="relative text-center">
              <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-300 text-base font-extrabold text-[#102b4e] shadow-md ring-4 ring-white">
                {step.number}
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#102b4e]">
                {step.title}
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-7 text-slate-600 sm:text-base sm:leading-7">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#102b4e]">
                Have questions about your loan requirements?
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Connect with our team to understand the available process.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#102b4e] px-6 py-3.5 font-semibold text-white transition hover:bg-[#193e68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102b4e]"
            >
              Contact Our Team
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}