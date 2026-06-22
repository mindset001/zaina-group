import type { Metadata } from "next";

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
  },
  {
    title: "Environmental Sustainability",
    description: "Implementing eco-friendly practices and promoting clean energy initiatives.",
  },
  {
    title: "Community Development",
    description: "Supporting infrastructure projects and social programs that enhance quality of life.",
  },
  {
    title: "Health & Well-being",
    description: "Partnering with health organizations to provide healthcare access to underserved communities.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-400">
            About Us
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
            Building reliable, sustainable industries since 2009.
          </h1>
        </div>
      </section>

      {/* History */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
              Our Story
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900">
              Founded December 13, 2009
            </h2>
          </div>
          <div className="lg:col-span-2">
            <p className="text-base leading-7 text-slate-600">
              Zaina Group Limited is a dynamic and diversified conglomerate
              with strategic investments across multiple industries,
              including Oil & Gas, Logistics, Real Estate, Construction, and
              IT Consulting. We are committed to driving progress through
              innovation, sustainability, and excellence in every sector we
              operate in. Our customer-centric approach ensures we provide
              cutting-edge solutions tailored to meet the evolving needs of
              our clients.
            </p>
            <p className="mt-4 text-base leading-7 text-slate-600">
              With over a decade of experience, Zaina Group Limited has
              established itself as a leader in key economic sectors,
              fostering growth, reliability, and sustainable development. Our
              operational framework is built on integrity, quality, and
              professionalism, enabling us to deliver high-impact solutions
              that enhance economic growth and improve the quality of life
              for communities.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="rounded-sm bg-white p-8 shadow-sm">
              <h2 className="text-xl font-bold text-navy-900">Our Vision</h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                To be a globally recognized leader in diversified industries,
                known for our commitment to quality, innovation, and
                sustainability.
              </p>
            </div>
            <div className="rounded-sm bg-white p-8 shadow-sm">
              <h2 className="text-xl font-bold text-navy-900">Our Mission</h2>
              <ul className="mt-4 space-y-3 text-base leading-7 text-slate-600">
                <li>
                  To deliver superior products and services that improve
                  quality of life.
                </li>
                <li>
                  To drive economic growth through innovation and strategic
                  investments.
                </li>
                <li>
                  To uphold sustainability by implementing environmentally
                  friendly business practices.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
            Core Values
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Our business philosophy
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((value, i) => (
            <div
              key={value.title}
              className="rounded-sm border border-navy-900/10 p-6"
            >
              <span className="text-sm font-bold text-gold-500">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-lg font-bold text-navy-900">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CSR */}
      <section id="csr" className="bg-navy-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
              Corporate Social Responsibility
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Giving back to society
            </h2>
            <p className="mt-6 text-base leading-7 text-white/70">
              Zaina Group Limited is dedicated to giving back to society
              through impactful CSR initiatives that reflect our commitment
              to social progress and economic empowerment.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {csrPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-sm border border-white/10 bg-white/5 p-6"
              >
                <h3 className="text-base font-bold text-gold-400">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
