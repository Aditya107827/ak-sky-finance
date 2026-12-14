import { useEffect, useState } from "react";
import SectionHeading from "../common/SectionHeading";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

/*
  Fill these in with your real details. Anything left empty is simply not
  shown, so no placeholder text ever appears on the live site.
  - phone: digits with country code, e.g. "919876543210"
  - whatsapp: same format as phone (opens wa.me chat)
  - email: e.g. "hello@example.com"
  - address: full office address
*/
const contactDetails = {
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
};

const initialForm = {
  fullName: "",
  phone: "",
  loanType: "",
  loanAmount: "",
  consent: false,
};

const loanOptions = [
  "Personal Loan",
  "Business Loan",
  "Home Loan",
  "Other",
];

export default function ContactSection({ defaultLoanType = "" }) {
  const [form, setForm] = useState(() => ({
    ...initialForm,
    loanType: defaultLoanType,
  }));

  const [errors, setErrors] = useState({});
  const [submitMessage, setSubmitMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Update selected loan when the detail page changes
  useEffect(() => {
    setForm((current) => ({
      ...current,
      loanType: defaultLoanType,
    }));
  }, [defaultLoanType]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
    }));

    setSubmitMessage("");
    setSubmitSuccess(false);
  }

  function validate() {
    const nextErrors = {};
    const normalizedPhone = form.phone.replace(/\D/g, "");

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }

    if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
      nextErrors.phone =
        "Enter a valid 10-digit Indian mobile number.";
    }

    if (!form.loanType) {
      nextErrors.loanType = "Please select a loan type.";
    }

    if (
      form.loanAmount &&
      (!Number.isFinite(Number(form.loanAmount)) ||
        Number(form.loanAmount) <= 0)
    ) {
      nextErrors.loanAmount =
        "Enter a valid amount greater than zero.";
    }

    if (!form.consent) {
      nextErrors.consent =
        "Consent is required to submit this enquiry.";
    }

    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitMessage("");

    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);

    try {
      // Get CSRF token
      const csrfResponse = await fetch(
        `${API_BASE_URL}/auth/csrf-token`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const csrfData = await csrfResponse.json();

      if (!csrfResponse.ok) {
        throw new Error(
          csrfData.message || "Unable to verify security token."
        );
      }

      // Submit enquiry
      const response = await fetch(
        `${API_BASE_URL}/enquiries`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            "X-CSRF-Token": csrfData.csrfToken,
          },
          body: JSON.stringify({
            name: form.fullName.trim(),
            phone: form.phone.replace(/\D/g, ""),
            loanType: form.loanType,
            loanAmount: form.loanAmount || null,
            consent: form.consent,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to submit your enquiry."
        );
      }

      // Reset form but preserve the selected loan type
      setForm({
        ...initialForm,
        loanType: defaultLoanType,
      });

      setErrors({});
      setSubmitSuccess(true);
      setSubmitMessage(
        "Thank you! Your enquiry has been submitted successfully."
      );
    } catch (error) {
      console.error("Enquiry submission error:", error);

      setSubmitMessage(
        error.message === "Failed to fetch"
          ? "Unable to connect to the server. Please try again shortly."
          : error.message || "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-500 focus:border-[#102b4e] focus:ring-2 focus:ring-[#102b4e]/10";

  const errorClass = "mt-2 text-sm text-red-700";

  const hasContactDetails = Object.values(contactDetails).some(Boolean);

  const contactLinkClass =
    "text-sm font-semibold text-white underline-offset-4 hover:text-amber-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300";

  return (
    <section id="contact" className="bg-slate-50 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="GET IN TOUCH"
          title="Let's Discuss Your Loan Requirements"
          description="Share your basic requirements and our team can guide you through the relevant next steps."
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-5 lg:gap-8">
          <div className="lg:col-span-2">
            <div className="h-full rounded-2xl bg-[#102b4e] p-6 text-white sm:p-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-amber-300">
                AK Sky Finance
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                We're here to help you explore your options.
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-200">
                Get in touch with our team in Lucknow to discuss your
                requirements and understand the relevant loan process.
              </p>

              <div className="mt-8 border-t border-white/15 pt-6">
                <p className="text-sm font-semibold text-amber-300">
                  Office Location
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-200">
                  {contactDetails.address ||
                    "Lucknow, Uttar Pradesh, India"}
                </p>

                {hasContactDetails && (
                  <ul className="mt-6 space-y-3">
                    {contactDetails.phone && (
                      <li>
                        <a
                          href={`tel:+${contactDetails.phone.replace(/\D/g, "")}`}
                          className={contactLinkClass}
                        >
                          Call us
                        </a>
                      </li>
                    )}

                    {contactDetails.whatsapp && (
                      <li>
                        <a
                          href={`https://wa.me/${contactDetails.whatsapp.replace(/\D/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={contactLinkClass}
                        >
                          Chat on WhatsApp
                        </a>
                      </li>
                    )}

                    {contactDetails.email && (
                      <li>
                        <a
                          href={`mailto:${contactDetails.email}`}
                          className={contactLinkClass}
                        >
                          {contactDetails.email}
                        </a>
                      </li>
                    )}
                  </ul>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:col-span-3">
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>

                  <input
                    id="fullName"
                    name="fullName"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Enter your name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? "fullName-error" : undefined
                    }
                  />

                  {errors.fullName && (
                    <p id="fullName-error" className={errorClass}>
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Mobile Number <span className="text-red-600">*</span>
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={10}
                    value={form.phone}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="10-digit mobile number"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? "phone-error" : undefined
                    }
                  />

                  {errors.phone && (
                    <p id="phone-error" className={errorClass}>
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="loanType"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Loan Type <span className="text-red-600">*</span>
                  </label>

                  <select
                    id="loanType"
                    name="loanType"
                    value={form.loanType}
                    onChange={handleChange}
                    className={inputClass}
                    aria-invalid={Boolean(errors.loanType)}
                    aria-describedby={
                      errors.loanType ? "loanType-error" : undefined
                    }
                  >
                    <option value="">Select loan type</option>

                    {loanOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>

                  {errors.loanType && (
                    <p id="loanType-error" className={errorClass}>
                      {errors.loanType}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="loanAmount"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Approximate Loan Amount (₹)
                  </label>

                  <input
                    id="loanAmount"
                    name="loanAmount"
                    type="number"
                    inputMode="numeric"
                    min="1"
                    step="1"
                    value={form.loanAmount}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="e.g. 500000"
                    aria-invalid={Boolean(errors.loanAmount)}
                    aria-describedby={
                      errors.loanAmount ? "loanAmount-error" : undefined
                    }
                  />

                  {errors.loanAmount && (
                    <p id="loanAmount-error" className={errorClass}>
                      {errors.loanAmount}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={form.consent}
                    onChange={handleChange}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#102b4e]"
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={
                      errors.consent ? "consent-error" : undefined
                    }
                  />

                  <span className="text-sm leading-6 text-slate-600">
                    I consent to AK Sky Finance using the details I provide
                    to respond to my enquiry, in accordance with its
                    applicable Privacy Policy.
                  </span>
                </label>

                {errors.consent && (
                  <p id="consent-error" className={errorClass}>
                    {errors.consent}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 w-full rounded-xl bg-[#102b4e] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#193e68] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102b4e]"
              >
                {isSubmitting ? "Submitting..." : "Submit Enquiry"}
              </button>

              <p
                role="status"
                aria-live="polite"
                className={`mt-4 text-sm leading-6 ${
                  submitSuccess ? "text-green-700" : "text-red-700"
                }`}
              >
                {submitMessage}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}