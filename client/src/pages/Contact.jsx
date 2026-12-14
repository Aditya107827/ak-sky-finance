
import ContactSection from "../components/home/ContactSection";

export default function Contact() {
  return (
    <main>
      <section className="bg-[#102b4e] px-4 py-14 text-white sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
            Contact Us
          </p>

          <h1 className="mt-4 max-w-3xl text-4xl font-bold sm:text-5xl">
            Let’s Discuss Your Loan Requirements
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-slate-300">
            Share your requirements with AK Sky Finance. Our team can guide
            you through the enquiry and application process.
          </p>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
