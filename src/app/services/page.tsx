import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services | NextWave Ventures",
  description:
    "Explore our vending machine and ATM services. Modern design, latest technology, and reliable service for any location.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-dark to-primary py-20 text-white text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Our Services</h1>
          <p className="mt-4 text-lg text-blue-200">
            From vending machines to ATMs, we deliver cutting-edge solutions tailored to your space.
          </p>
        </div>
      </section>

      {/* Vending Machines */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                Vending Machines
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
                Smart Vending for Modern Spaces
              </h2>
              <p className="mt-4 text-muted leading-relaxed">
                Our sophisticated vending machines feature sleek, modern design and are equipped with the latest technology to offer a diverse array of snacks and beverages — from healthy options to indulgent treats.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Contactless payment & mobile wallet support",
                  "Real-time inventory monitoring & alerts",
                  "Energy-efficient LED lighting & cooling",
                  "Wide selection: snacks, beverages, fresh food",
                  "ADA-compliant accessible design",
                  "Custom branding options available",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                    <svg className="mt-0.5 h-5 w-5 shrink-0 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-muted">Ideal For</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Offices", "Schools & Universities", "Hospitals", "Gyms & Rec Centers", "Hotels"].map((place) => (
                  <span key={place} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    {place}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 p-12">
              <svg className="h-48 w-48 text-primary/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={0.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <hr className="border-slate-200" />
      </div>

      {/* ATMs */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="order-2 lg:order-1 flex items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-50 to-blue-50 p-12">
              <svg className="h-48 w-48 text-primary/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={0.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <div className="order-1 lg:order-2">
              <span className="inline-block rounded-full bg-emerald-100 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                ATMs
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
                Secure, Convenient Financial Access
              </h2>
              <p className="mt-4 text-muted leading-relaxed">
                Our state-of-the-art ATMs provide secure, convenient access to financial services around the clock. Integrated with the latest security features, they ensure safe transactions for every user.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "EMV chip & contactless card support",
                  "Anti-skimming & encryption technology",
                  "ADA-compliant with audio guidance",
                  "High-resolution touchscreen display",
                  "Remote monitoring & cash management",
                  "Revenue sharing programs available",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                    <svg className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-muted">Ideal For</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {["Malls", "Office Buildings", "Transit Stations", "Convenience Stores", "Entertainment Venues"].map((place) => (
                  <span key={place} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    {place}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-dark py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-3xl font-bold tracking-tight">
            Interested in Our Services?
          </h2>
          <p className="mt-4 text-blue-200">
            We&apos;ll review your request and arrange a convenient time for a site inspection to ensure the best machine placement and product selection.
          </p>
          <Link
            href="/book-online"
            className="mt-8 inline-flex items-center rounded-full bg-white px-8 py-3 text-sm font-semibold text-primary-dark shadow transition hover:bg-blue-50"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
