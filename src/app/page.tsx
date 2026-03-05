import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 py-28 md:py-40">
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl leading-tight">
            Elevate Every Location with Smart Vending&nbsp;&amp;&nbsp;ATMs
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-blue-100">
            NextWave Ventures provides aesthetically appealing vending machines and ATMs packed with the latest features — enhancing the experience of every customer while adding value to the locations we serve.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/services"
              className="inline-flex items-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary-dark shadow-lg transition hover:bg-blue-50"
            >
              Our Services
            </Link>
            <Link
              href="/book-online"
              className="inline-flex items-center rounded-full border-2 border-white/40 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight text-foreground">
            Why NextWave?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted">
            We believe in reliability and seamless service. Here&apos;s what sets us apart.
          </p>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
                title: "Latest Technology",
                desc: "Our machines are equipped with cutting-edge tech for contactless payments, real-time inventory, and remote monitoring.",
              },
              {
                icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
                title: "24/7 Availability",
                desc: "Round-the-clock access to snacks, beverages, and financial services wherever your customers need them.",
              },
              {
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                title: "Secure & Reliable",
                desc: "State-of-the-art security features ensure safe transactions and dependable uptime you can count on.",
              },
              {
                icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064",
                title: "Diverse Selection",
                desc: "From healthy options to indulgent treats, our vending machines cater to every taste and preference.",
              },
              {
                icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
                title: "Perfect for Any Venue",
                desc: "Offices, educational institutions, malls, transit stations, and recreational facilities — we fit everywhere.",
              },
              {
                icon: "M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
                title: "Sleek Modern Design",
                desc: "Aesthetically appealing machines that complement your space rather than clutter it.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-8 shadow-sm border border-slate-100 transition hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                  </svg>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-dark py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-3xl font-bold tracking-tight">Ready to Get Started?</h2>
          <p className="mt-4 text-blue-200">
            Let us find the perfect vending or ATM solution for your location. Book a free consultation today.
          </p>
          <Link
            href="/book-online"
            className="mt-8 inline-flex items-center rounded-full bg-white px-8 py-3 text-sm font-semibold text-primary-dark shadow transition hover:bg-blue-50"
          >
            Book Online
          </Link>
        </div>
      </section>
    </>
  );
}
