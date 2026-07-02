import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import RevealCard from "@/components/RevealCard";

export const metadata: Metadata = {
  title: "About Us | Zaina Group Limited",
  description:
    "Learn about Zaina Group Limited's history, vision, mission, core values, and corporate social responsibility initiatives.",
};

const coreValues = [
  {
    title: "Integrity",
    description: "We uphold honesty, transparency, and accountability in all operations.",
  },
  {
    title: "Excellence",
    description: "We strive for the highest standards of quality and performance.",
  },
  {
    title: "Innovation",
    description: "We embrace new technologies and forward-thinking strategies.",
  },
  {
    title: "Customer-Centricity",
    description: "Our clients' needs drive our business solutions.",
  },
  {
    title: "Sustainability",
    description: "We prioritize eco-friendly practices to reduce environmental impact.",
  },
  {
    title: "Teamwork",
    description: "We foster collaboration and synergy across all our subsidiaries.",
  },
];

const csrPillars = [
  {
    title: "Education & Youth Empowerment",
    description: "Scholarships, skills development programs, and mentorship opportunities.",
    span: "lg:col-span-2",
  },
  {
    title: "Environmental Sustainability",
    description: "Implementing eco-friendly practices and promoting clean energy initiatives.",
    span: "",
  },
  {
    title: "Community Development",
    description: "Supporting infrastructure projects and social programs that enhance quality of life.",
    span: "",
  },
  {
    title: "Health & Well-being",
    description: "Partnering with health organizations to provide healthcare access to underserved communities.",
    span: "lg:col-span-2",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-blue-950 text-white">
        <p
          aria-hidden
          className="pointer-events-none absolute -top-10 left-1/2 w-full -translate-x-1/2 select-none text-center text-[26vw] font-bold leading-none tracking-tight text-white/[0.04] sm:text-[18vw]"
        >
          2009
        </p>
        <div className="relative mx-auto max-w-7xl px-6 py-28 lg:px-8 lg:py-36">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
              About Us
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl">
              Building reliable, sustainable industries since 2009.
            </h1>
          </Reveal>
        </div>
      </section>

      {/* History */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
              Our Story
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-blue-900">
              Founded December 13, 2009
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-2">
            <p className="text-lg leading-8 text-slate-600">
              Zaina Group Limited is a dynamic and diversified conglomerate
              with strategic investments across multiple industries,
              including Oil & Gas, Logistics, Real Estate, Construction, and
              IT Consulting. We are committed to driving progress through
              innovation, sustainability, and excellence in every sector we
              operate in.
            </p>
            <p className="mt-5 text-base leading-7 text-slate-600">
              With over a decade of experience, Zaina Group Limited has
              established itself as a leader in key economic sectors,
              fostering growth, reliability, and sustainable development. Our
              operational framework is built on integrity, quality, and
              professionalism, enabling us to deliver high-impact solutions
              that enhance economic growth and improve the quality of life
              for communities.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-5">
            <RevealCard
              index={0}
              className="relative overflow-hidden rounded-md bg-blue-900 p-10 text-white lg:col-span-2"
            >
              <span className="absolute -top-6 left-6 text-7xl font-bold text-white/10">
                &ldquo;
              </span>
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-400">
                Our Vision
              </h2>
              <p className="mt-5 text-xl font-medium leading-8">
                To be a globally recognized leader in diversified industries,
                known for our commitment to quality, innovation, and
                sustainability.
              </p>
            </RevealCard>
            <RevealCard
              index={1}
              className="rounded-md border border-blue-900/10 bg-white p-10 shadow-sm lg:col-span-3"
            >
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
                Our Mission
              </h2>
              <ul className="mt-5 space-y-4">
                {[
                  "To deliver superior products and services that improve quality of life.",
                  "To drive economic growth through innovation and strategic investments.",
                  "To uphold sustainability by implementing environmentally friendly business practices.",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-3 text-base leading-7 text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                    {line}
                  </li>
                ))}
              </ul>
            </RevealCard>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">
            Core Values
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-blue-900 sm:text-5xl">
            Our business philosophy
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((value, i) => (
            <RevealCard
              key={value.title}
              index={i}
              className="group relative overflow-hidden rounded-md border border-blue-900/10 p-6 transition-colors duration-300 hover:border-orange-500/40"
            >
              <span className="absolute -right-2 -top-4 text-6xl font-bold text-blue-900/5 transition-colors duration-300 group-hover:text-orange-500/15">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="relative text-lg font-bold text-blue-900">
                {value.title}
              </h3>
              <p className="relative mt-2 text-sm leading-6 text-slate-600">
                {value.description}
              </p>
            </RevealCard>
          ))}
        </div>
      </section>

      {/* CSR */}
      <section id="csr" className="bg-blue-900 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-400">
              Corporate Social Responsibility
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Giving back to society
            </h2>
            <p className="mt-6 text-base leading-7 text-white/70">
              Zaina Group Limited is dedicated to giving back to society
              through impactful CSR initiatives that reflect our commitment
              to social progress and economic empowerment.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 lg:grid-cols-4">
            {csrPillars.map((pillar, i) => (
              <RevealCard
                key={pillar.title}
                index={i}
                className={`rounded-md border border-white/10 bg-white/5 p-7 ${pillar.span}`}
              >
                <span className="text-2xl font-bold text-orange-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-base font-bold">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  {pillar.description}
                </p>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
