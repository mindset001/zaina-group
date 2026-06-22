import Link from "next/link";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import RevealCard from "@/components/RevealCard";
import DivisionsShowcase from "@/components/DivisionsShowcase";
import Marquee from "@/components/Marquee";
import Magnetic from "@/components/Magnetic";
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

const statOffsets = ["sm:translate-y-0", "sm:translate-y-6", "sm:-translate-y-2", "sm:translate-y-4"];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="animate-blob absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--color-navy-700),_transparent_60%)]" />
        <div className="animate-blob-slow absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(201,151,47,0.18),_transparent_55%)]" />
        <Hero />
      </section>

      <Marquee items={divisions.map((d) => d.sector)} />

      {/* About snippet */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
              About Us
            </p>
            <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-navy-900 sm:text-5xl">
              A diversified leader in{" "}
              <span className="text-gold-600">key economic sectors</span>.
            </h2>
            <p className="mt-8 text-lg leading-8 text-slate-600">
              With over a decade of experience, Zaina Group Limited has
              established itself as a leader in key economic sectors,
              fostering growth, reliability, and sustainable development. Our
              operational framework is built on integrity, quality, and
              professionalism.
            </p>
            <Magnetic className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-gold-600"
              >
                Learn more about our story →
              </Link>
            </Magnetic>
          </Reveal>
          <div className="grid grid-cols-2 gap-5">
            {[
              { value: "15+", label: "Years of operation" },
              { value: "5", label: "Business divisions" },
              { value: "12+", label: "Years in IT innovation" },
              { value: "2009", label: "Year founded" },
            ].map((stat, i) => (
              <RevealCard
                key={stat.label}
                index={i}
                className={`rounded-md border border-navy-900/10 bg-navy-50 p-7 ${statOffsets[i]}`}
              >
                <p className="text-4xl font-bold tracking-tight text-navy-900">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-slate-600">{stat.label}</p>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section id="divisions" className="relative overflow-hidden bg-navy-950 py-24 text-white">
        <div className="animate-blob-slow absolute inset-0 bg-[radial-gradient(circle_at_top_left,_var(--color-navy-700),_transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
              Our Business Divisions
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Strategic investments across five industries
            </h2>
          </Reveal>

          <div className="mt-14">
            <DivisionsShowcase />
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
            Why Choose Zaina Group
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">
            Built on integrity, quality, and professionalism
          </h2>
        </Reveal>

        <div className="mt-14 divide-y divide-navy-900/10 border-t border-navy-900/10">
          {whyChooseUs.map((item, i) => (
            <RevealCard key={item.title} index={i} className="group">
              <div
                data-cursor-hover
                className="flex flex-col items-start gap-6 py-8 sm:flex-row sm:items-center"
              >
                <span className="text-5xl font-bold text-navy-900/10 transition-colors duration-300 group-hover:text-gold-500/30 sm:w-24 sm:text-6xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-navy-900 sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
                <div className="h-px w-12 origin-left scale-x-0 bg-gold-500 transition-transform duration-300 group-hover:scale-x-100 sm:w-16" />
              </div>
            </RevealCard>
          ))}
        </div>
      </section>

      {/* CSR highlight */}
      <section className="bg-navy-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
                Corporate Social Responsibility
              </p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                Giving back to the communities we serve
              </h2>
              <p className="mt-6 text-base leading-7 text-white/70">
                Our CSR efforts span education and youth empowerment,
                environmental sustainability, community development, and
                health and well-being &mdash; reflecting our commitment to
                social progress and economic empowerment.
              </p>
              <Magnetic className="mt-6">
                <Link
                  href="/about#csr"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-gold-400 hover:text-gold-300"
                >
                  See our CSR initiatives →
                </Link>
              </Magnetic>
            </Reveal>
            <div className="grid grid-cols-2 gap-4">
              <RevealCard
                index={0}
                className="col-span-2 rounded-md border border-white/10 bg-white/5 p-6 text-sm font-medium leading-6 sm:col-span-1 sm:row-span-2"
              >
                <p className="text-3xl font-bold text-gold-400">01</p>
                <p className="mt-3">Education & Youth Empowerment</p>
              </RevealCard>
              <RevealCard
                index={1}
                className="rounded-md border border-white/10 bg-white/5 p-6 text-sm font-medium leading-6"
              >
                <p className="text-2xl font-bold text-gold-400">02</p>
                <p className="mt-2">Environmental Sustainability</p>
              </RevealCard>
              <RevealCard
                index={2}
                className="rounded-md border border-white/10 bg-white/5 p-6 text-sm font-medium leading-6"
              >
                <p className="text-2xl font-bold text-gold-400">03</p>
                <p className="mt-2">Community Development</p>
              </RevealCard>
              <RevealCard
                index={3}
                className="col-span-2 rounded-md border border-white/10 bg-white/5 p-6 text-sm font-medium leading-6 sm:col-span-1"
              >
                <p className="text-2xl font-bold text-gold-400">04</p>
                <p className="mt-2">Health & Well-being</p>
              </RevealCard>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-md p-[2px]">
            <div
              aria-hidden
              className="absolute -inset-[60%] animate-spin-slow bg-[conic-gradient(from_0deg,_var(--color-gold-300),_var(--color-navy-700),_var(--color-gold-300))]"
            />
            <div className="relative flex flex-col items-start justify-between gap-6 rounded-md bg-gold-500 p-10 sm:flex-row sm:items-center lg:p-14">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
                  Let&rsquo;s build a sustainable future together.
                </h2>
                <p className="mt-3 text-sm text-navy-900/80">
                  Reach out to us today for business inquiries and
                  partnerships.
                </p>
              </div>
              <Magnetic>
                <Link
                  href="/contact"
                  className="block shrink-0 rounded-sm bg-navy-950 px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-navy-900"
                >
                  Get in Touch
                </Link>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
