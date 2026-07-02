export type Division = {
  slug: string;
  name: string;
  sector: string;
  summary: string;
  highlights: string[];
  gradient: string;
  glow: string;
  website: string;
  logo?: string;
};

export const divisions: Division[] = [
  {
    slug: "sanduff-oil-gas",
    name: "Sanduff Oil & Gas",
    sector: "Oil & Gas",
    gradient: "from-amber-500 to-orange-700",
    glow: "rgba(217,119,6,0.35)",
    website: "https://sanduff-oil.vercel.app/",
    logo: "/sanduff.jpeg",
    summary:
      "Specializes in the importation, storage, marketing, and distribution of petroleum products across Nigeria.",
    highlights: [
      "Energy security with a focus on minimizing environmental impact",
      "A robust distribution network reaching urban and remote areas",
      "High standards of quality control and regulatory compliance",
      "Investment in renewable energy solutions for sector sustainability",
    ],
  },
  {
    slug: "northoak-global-investment",
    name: "Northoak Global Investment Limited",
    sector: "Logistics",
    gradient: "from-sky-500 to-blue-700",
    glow: "rgba(2,132,199,0.35)",
    website: "https://northoak.vercel.app/",
    logo: "/northoak.jpeg",
    summary:
      "A key player in petroleum logistics and transportation, ensuring efficient delivery of petroleum products across Nigeria, particularly in the northern region.",
    highlights: [
      "Bulk petroleum transportation with modern, well-maintained tankers",
      "General contracts, procurement, and supply of goods to various industries",
      "Logistics solutions prioritizing safety, efficiency, and compliance",
    ],
  },
  {
    slug: "suncity-integrated-resources",
    name: "Suncity Integrated Resources Limited",
    sector: "Real Estate & Property Development",
    gradient: "from-emerald-500 to-teal-700",
    glow: "rgba(13,148,136,0.35)",
    website: "https://suncity-ashen.vercel.app/",
    logo: "/suncity.png",
    summary:
      "A premier real estate firm engaged in the development, management, and investment of residential, commercial, and mixed-use properties.",
    highlights: [
      "Luxury and affordable housing projects designed for modern living",
      "Commercial property development to support business growth",
      "Sustainable real estate solutions with a focus on conservation",
      "Property management services to ensure long-term asset value",
    ],
  },
  {
    slug: "zaina-nigeria",
    name: "Zaina Nigeria Limited",
    sector: "Construction & Infrastructure",
    gradient: "from-orange-500 to-red-700",
    glow: "rgba(194,65,12,0.35)",
    website: "https://zaina-limited.vercel.app/",
    logo: "/logo.png",
    summary:
      "A full-service construction and engineering company providing top-tier infrastructure solutions.",
    highlights: [
      "Project planning, design, and execution across residential, commercial, and industrial structures",
      "General contracting and procurement for large-scale development projects",
      "Road and infrastructure development to support economic growth",
      "Strict adherence to safety, quality, and environmental standards",
    ],
  },
  {
    slug: "mudango-computers",
    name: "Mudango Computers Limited",
    sector: "IT Consulting & Technology Solutions",
    gradient: "from-violet-500 to-purple-700",
    glow: "rgba(126,34,206,0.35)",
    website: "https://mudango.vercel.app/",
    logo: "/mudango.jpeg",
    summary:
      "A cutting-edge IT consulting and technology solutions provider, offering innovative services to businesses of all sizes.",
    highlights: [
      "Cybersecurity and network infrastructure solutions",
      "IT outsourcing and managed services for business efficiency",
      "Custom software development and system integration",
      "Cloud computing solutions to drive digital transformation",
    ],
  },
];
