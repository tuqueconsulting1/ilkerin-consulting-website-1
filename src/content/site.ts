// Static site content shared by navigation, footer and pages.
// All copy is taken word for word from the original ilkerinconsulting.com (WordPress) pages;
// the only change is the brand name, written "Ilkerin Consulting" throughout.

export type Service = {
  slug: string;
  title: string;
  description: string;
  items: string[];
};

export const services: Service[] = [
  {
    slug: "tax-compliance",
    title: "Tax and Compliance",
    description:
      "Stay ahead of regulatory changes and maintain compliance with our comprehensive tax and compliance services. We offer guidance on new laws and regulations, tax compliance for financial services, and risk planning and mitigation to help you navigate the complex regulatory landscape.",
    items: [
      "AML/CTF Compliance",
      "ESG IFRS S1 & S2 Compliance",
      "Risk Planning and Mitigation",
      "Financial Sector Regulatory Reporting",
      "Tax Compliance for Financial Services",
      "New Laws and Regulations",
    ],
  },
  {
    slug: "people-development",
    title: "People Development",
    description:
      "Empower your workforce and foster a thriving organizational culture with our people development services. We provide workplace mental wellness programs, conflict resolution and mediation, and team-building activities designed to enhance performance, collaboration, and employee satisfaction.",
    items: [
      "Pension Schemes Good Governance",
      "Board Evaluations and Trainings",
      "Tax and Financial Reporting",
      "ICT and Cybersecurity/Data Protection",
      "Green Finance training for CEOs",
      "Team building, people development & workplace mental wellness",
    ],
  },
  {
    slug: "corporate-finance",
    title: "Corporate Finance Advisory",
    description:
      "Navigate the complexities of corporate finance with our expert advisory services. From financial institution licensing support to capital raising and strategic planning, we provide the insights and strategies you need to optimize your financial performance and achieve sustainable growth.",
    items: [
      "Financial Institutions Licensing Support",
      "Capital Raising",
      "Strategic Planning",
      "Deal Negotiations and Structuring",
      "ESG Policy Frameworks and Budgeting",
      "Corporate Due Diligence",
      "Financial Modelling and Feasibility Studies",
    ],
  },
  {
    slug: "technology-data",
    title: "Technology & Data",
    description:
      "Leverage the power of technology and data to drive your business forward. Our services include ICT system audits, cybersecurity assurance, and business process automation, ensuring your organization remains secure, efficient, and competitive in the digital age.",
    items: [
      "ICT System Audits",
      "Cybersecurity Assurance",
      "Financial Systems Quality Assurance",
      "Data Governance",
      "Business Processes Automation",
      "Digital Platforms and Product Design",
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export type Industry = { slug: string; name: string; image: string };

/** "Industries We Serve" on the home page, with the original photos (in /public/images). */
export const industries: Industry[] = [
  { slug: "banks", name: "Banks and Microfinance Banks", image: "/images/industry-banks.webp" },
  { slug: "digital-credit-providers", name: "Digital Credit Providers", image: "/images/industry-digital-credit.webp" },
  { slug: "pension-investment", name: "Pension Funds and Investment Firms", image: "/images/industry-pensions.webp" },
  { slug: "regulators", name: "Financial Service Sector Regulators", image: "/images/industry-regulators.webp" },
];


/** Order of the four capabilities on the home page, as on the original site. */
export const homeServiceOrder = ["corporate-finance", "technology-data", "tax-compliance", "people-development"];

export const company = {
  intro:
    "We help unlock growth and ensure unwavering compliance in the digital financial services space.",
  about:
    "Ilkerin Consulting is dedicated to helping businesses in the financial sector achieve growth, compliance, and sustainability. Our expert team provides innovative solutions tailored to your unique needs.",
  approach:
    "We go deep to unlock insight and have the courage to act. We bring the right people together to challenge established thinking and drive transformation. We work with our clients to build the capabilities that enable organizations to achieve sustainable advantage. We are shaping the future. Together.",
  mission:
    "Our mission is to equip our clients with practical and innovative solutions to scale their businesses and build a dependable firm that attracts and empowers exceptional talent",
  values: ["Integrity", "Innovation", "Teamwork", "Eco-friendliness"],
};

export type Testimonial = { quote: string; name: string; company: string };

export const testimonials: Testimonial[] = [
  {
    quote:
      "The Ilkerin team provided exceptional support during our recent regulatory compliance review. Their deep knowledge of the financial sector and personalized approach made the process seamless. We're confident in our compliance strategy and appreciate the ongoing support they provide.",
    name: "Kevin Omondi",
    company: "Watu Credit Limited",
  },
  {
    quote:
      "Partnering with Ilkerin for our data governance needs was one of the best decisions we made. Their team guided us through every step, ensuring compliance and enhancing our data security. We now have a robust data management framework that aligns perfectly with our operational goals.",
    name: "Mary Njeri",
    company: "Aventus Technologies Limited",
  },
  {
    quote:
      "Ilkerin's expertise in corporate finance advisory has been instrumental in our growth. Their strategic insights and meticulous approach helped us secure the right funding and streamline our operations. We're now better positioned to scale our business and achieve our long-term goals.",
    name: "John Mwangi",
    company: "Fincorp Credit Limited",
  },
];

/** Client logos in /public/clients (from the current site). */
export const clients = [
  { name: "Watu", logo: "watu.jpg" },
  { name: "NSSF", logo: "nssf.jpg" },
  { name: "Public Service Superannuation Fund", logo: "pssf.png" },
  { name: "United Nations Joint Staff Pension Fund", logo: "unjspf.jpg" },
  { name: "Agricultural Finance Corporation", logo: "afc.jpg" },
  { name: "Fincorp Credit", logo: "fincorp-credit.jpg" },
  { name: "Aventus Technologies", logo: "aventus.jpg" },
  { name: "Bamba", logo: "bamba.jpg" },
  { name: "Oye", logo: "oye.jpg" },
  { name: "OYA Micro-Credit Kenya", logo: "oya-microcredit.png" },
  { name: "Girls First Finance", logo: "girls-first-finance.jpg" },
  { name: "Digivante Africa", logo: "digivante-africa.jpg" },
  { name: "Afrinet Global", logo: "afrinet-global.jpg" },
  { name: "Liaison Group", logo: "liaison-group.jpg" },
  { name: "Wintara", logo: "wintara.jpg" },
  { name: "County Government of Kajiado", logo: "kajiado-county.png" },
  { name: "Kenya Utalii College", logo: "kenya-utalii-college.jpg" },
  { name: "Lonza", logo: "lonza.jpg" },
  { name: "GLAD", logo: "glad.jpg" },
  { name: "MO", logo: "mo.jpg" },
  // From the client slide of the Sun King presentation (Dec 2026).
  { name: "Access Bank", logo: "access-bank.png" },
  { name: "Crown Paints Kenya", logo: "crown-paints.png" },
  { name: "Nyayo Tea Zones Development Corporation", logo: "nyayo-tea-zones.png" },
  { name: "Taita Taveta University", logo: "taita-taveta-university.png" },
  { name: "Apeiro", logo: "apeiro.png" },
  { name: "Zaoshinani", logo: "zaoshinani.png" },
  { name: "FISTR", logo: "fistr.png" },
  { name: "Tuque Consulting", logo: "tuque-consulting.png" },
];

export type NavItem = { href: string; label: string; children?: NavItem[] };

export const mainNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/our-capabilities", label: "Our Capabilities" },
  { href: "/about-us", label: "About Us", children: [{ href: "/about-us/our-team", label: "Our Team" }] },
  { href: "/blog", label: "Blog" },
  { href: "/contacts", label: "Contact Us" },
];

export const consultationCta = { href: "/book-consultation", label: "Book a free consultation" };
