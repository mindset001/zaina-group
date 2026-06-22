import Link from "next/link";
import { divisions } from "@/lib/divisions";

const whyChooseUs = [
  {
    title: "Proven Industry Experience",
    description: "Over a decade of excellence across multiple sectors.",
  },
  {
    title: "Diverse Expertise",
    description:
      "A strong portfolio spanning Oil & Gas, Logistics, Real Estate, Construction, and IT.",
  },
  {
    title: "Commitment to Quality & Safety",
    description:
      "Strict adherence to industry regulations and best practices.",
  },
  {
    title: "Sustainable & Ethical Practices",
    description: "A responsible approach to economic development.",
  },
  {
    title: "Customer Satisfaction & Innovation",
    description:
      "Delivering tailor-made solutions that exceed client expectations.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--color-navy-700),_transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-28 lg:px-8 lg:py-36">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-400">
            Founded 2009 · Abuja, Nigeria
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Building progress across{" "}
            <span className="text-gold-400">five</span> strategic industries.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Zaina Group Limited is a dynamic and diversified conglomerate with
            strategic investments in Oil & Gas, Logistics, Real Estate,
            Construction, and IT Consulting &mdash; driving progress through
            innovation, sustainability, and excellence.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/#divisions"
              className="rounded-sm bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
            >
              Explore Our Divisions
            </Link>
            <Link
              href="/contact"
              className="rounded-sm border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/60"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* About snippet */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
              About Us
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              A diversified leader in key economic sectors
            </h2>
            <p className="mt-6 text-base leading-7 text-slate-600">
              With over a decade of experience, Zaina Group Limited has
              established itself as a leader in key economic sectors,
              fostering growth, reliability, and sustainable development. Our
              operational framework is built on integrity, quality, and
              professionalism, enabling us to deliver high-impact solutions
              that enhance economic growth and improve the quality of life
              for communities.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-gold-600"
            >
              Learn more about our story →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-sm border border-navy-900/10 bg-navy-50 p-6">
              <p className="text-3xl font-bold text-navy-900">15+</p>
              <p className="mt-1 text-sm text-slate-600">Years of operation</p>
            </div>
            <div className="rounded-sm border border-navy-900/10 bg-navy-50 p-6">
              <p className="text-3xl font-bold text-navy-900">5</p>
              <p className="mt-1 text-sm text-slate-600">Business divisions</p>
            </div>
            <div className="rounded-sm border border-navy-900/10 bg-navy-50 p-6">
              <p className="text-3xl font-bold text-navy-900">12+</p>
              <p className="mt-1 text-sm text-slate-600">
                Years in IT innovation
              </p>
            </div>
            <div className="rounded-sm border border-navy-900/10 bg-navy-50 p-6">
              <p className="text-3xl font-bold text-navy-900">2009</p>
              <p className="mt-1 text-sm text-slate-600">Year founded</p>
            </div>
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section id="divisions" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
              Our Business Divisions
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Strategic investments across five industries
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {divisions.map((division) => (
              <div
                key={division.slug}
                className="flex flex-col rounded-sm border border-navy-900/10 bg-white p-6 transition-shadow hover:shadow-lg"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-gold-600">
                  {division.sector}
                </p>
                <h3 className="mt-2 text-lg font-bold text-navy-900">
                  {division.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                  {division.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
            Why Choose Zaina Group
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Built on integrity, quality, and professionalism
          </h2>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item) => (
            <div key={item.title}>
              <div className="h-1 w-10 bg-gold-500" />
              <h3 className="mt-4 text-base font-bold text-navy-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CSR highlight */}
      <section className="bg-navy-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
                Corporate Social Responsibility
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Giving back to the communities we serve
              </h2>
              <p className="mt-6 text-base leading-7 text-white/70">
                Our CSR efforts span education and youth empowerment,
                environmental sustainability, community development, and
                health and well-being &mdash; reflecting our commitment to
                social progress and economic empowerment.
              </p>
              <Link
                href="/about#csr"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-400 hover:text-gold-300"
              >
                See our CSR initiatives →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                "Education & Youth Empowerment",
                "Environmental Sustainability",
                "Community Development",
                "Health & Well-being",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-sm border border-white/10 bg-white/5 p-5 text-sm font-medium leading-6"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-sm bg-gold-500 p-10 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-navy-950 sm:text-3xl">
              Let&rsquo;s build a sustainable future together.
            </h2>
            <p className="mt-2 text-sm text-navy-900/80">
              Reach out to us today for business inquiries and partnerships.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-sm bg-navy-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-900"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
