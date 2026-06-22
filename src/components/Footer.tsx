import Link from "next/link";
import { divisions } from "@/lib/divisions";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-gold-500 text-lg font-bold text-navy-950">
                Z
              </span>
              <span className="text-lg font-bold tracking-tight">
                ZAINA GROUP
              </span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-white/60">
              A dynamic and diversified conglomerate driving progress through
              innovation, sustainability, and excellence since 2009.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gold-400">
              Our Divisions
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {divisions.map((d) => (
                <li key={d.slug}>{d.name}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gold-400">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>
                <Link href="/about" className="hover:text-gold-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#divisions" className="hover:text-gold-300">
                  Business Divisions
                </Link>
              </li>
              <li>
                <Link href="/about#csr" className="hover:text-gold-300">
                  Corporate Social Responsibility
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-300">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gold-400">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li>No. 8, Kinshasha Street, Wuse 6, Abuja, Nigeria</li>
              <li>
                <a
                  href="mailto:info@zainagroupng.com"
                  className="hover:text-gold-300"
                >
                  info@zainagroupng.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Zaina Group Limited. All rights reserved.</p>
          <p>Abuja, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
