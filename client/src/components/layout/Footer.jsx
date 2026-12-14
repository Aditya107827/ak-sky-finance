
const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Loan Services", href: "#loans" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0b1f38] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
        <div>
          <a href="#home" className="inline-block text-xl font-extrabold tracking-tight">
            AK SKY FINANCE
          </a>

          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">
            Financial services and loan guidance for your requirements.
            Connect with our team in Lucknow to explore available options.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-amber-300">
            Quick Links
          </h2>

          <nav aria-label="Footer navigation" className="mt-4 flex flex-col items-start gap-3">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-300 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-amber-300">
            Important Information
          </h2>

          <p className="mt-4 text-sm leading-7 text-slate-300">
            Loan eligibility, terms and approval depend on the relevant
            lender. Loan approval is not guaranteed.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>
            © {new Date().getFullYear()} AK Sky Finance. All rights reserved.
          </p>

          <p>Lucknow, Uttar Pradesh, India</p>
        </div>
      </div>
    </footer>
  );
}
