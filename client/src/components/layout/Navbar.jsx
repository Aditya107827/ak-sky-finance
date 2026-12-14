
import { useState } from "react";
import { Link } from "react-router-dom";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Loan Services", href: "/#loans" },
  { label: "About Us", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#102b4e] text-lg font-bold text-white">
            AK
          </div>

          <div className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-[#102b4e]">
              AK SKY
            </span>
            <span className="mt-1 block text-[10px] font-semibold tracking-[0.25em] text-slate-500">
              FINANCE
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navigation.map((item) =>
            item.to ? (
              <Link
                key={item.label}
                to={item.to}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-[#102b4e]"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-[#102b4e]"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          

          <a
            href="/#contact"
            className="rounded-xl bg-[#102b4e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#193e68]"
          >
            Enquire Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="rounded-lg border border-slate-200 px-3 py-2 text-xl text-[#102b4e] md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-slate-100 bg-white px-5 py-5 md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">

            {navigation.map((item) =>
              item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  {item.label}
                </a>
              )
            )}

            <a
              href="/#contact"
              onClick={closeMenu}
              className="mt-3 rounded-xl bg-[#102b4e] px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Enquire Now
            </a>

            <button
              type="button"
              onClick={() =>
                setLanguage(language === "EN" ? "HI" : "EN")
              }
              className="mt-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-[#102b4e]"
            >
              {language === "EN" ? "हिंदी में देखें" : "View in English"}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
