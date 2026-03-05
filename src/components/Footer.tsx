import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold text-white">
              NextWave <span className="text-primary-light">Ventures</span>
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Providing aesthetically appealing vending machines and ATMs packed with the latest features to serve you better.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="mt-3 space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/book-online", label: "Book Online" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <a href="mailto:nwventures.team@gmail.com" className="hover:text-white transition-colors">
                  nwventures.team@gmail.com
                </a>
              </li>
              <li>Mon – Fri: 9:00 AM – 5:00 PM</li>
              <li>Saturday: 9:00 AM – 5:00 PM</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} NextWave Ventures. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
