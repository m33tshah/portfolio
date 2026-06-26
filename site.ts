// Single source of truth. Edit this file to update the website.
// Sections are reorderable via `siteConfig.sections`.

export type SectionId =
  | "hero"
  | "about"
  | "experience"
  | "projects"
  | "photography"
  | "videography"
  | "achievements"
  | "certifications"
  | "skills"
  | "testimonials"
  | "blog"
  | "contact";

export const siteConfig = {
  name: "Meet Shah",
  role: "Marketing Strategist · Creative Director · Founder",
  location: "Bangalore, India",
  email: "m16bshah@gmail.com",
  phone: "+91 9108157799",
  resumeUrl: "/resume.pdf",
  tagline: "Building brands, campaigns and stories that earn attention.",
  intro:
    "I help founders and teams turn vision into market presence — through marketing strategy, creative direction, photography and product storytelling.",
  navOrder: [
    "about",
    "experience",
    "projects",
    "photography",
    "achievements",
    "contact",
  ] satisfies SectionId[],
  sections: [
    "hero",
    "about",
    "experience",
    "projects",
    "photography",
    "videography",
    "achievements",
    "certifications",
    "skills",
    "testimonials",
    "contact",
  ] satisfies SectionId[],
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/meetshah" },
    { label: "Instagram", href: "https://instagram.com/meetshah" },
    { label: "Behance", href: "https://behance.net/meetshah" },
    { label: "GitHub", href: "https://github.com/meetshah" },
  ],
};

export const about = {
  portrait: "", // url; leave empty for typographic portrait
  bio: [
    "I'm Meet — a marketing and creative generalist with a builder's instinct. Over the last several years I've led brand and growth work across early-stage startups, helped founders sharpen their narrative, and shipped campaigns that turned cold audiences into communities.",
    "I move between strategy, design and storytelling. Whether it's a brand identity, a launch campaign, an editorial photo essay or a go-to-market plan — I care about the same thing: clarity, taste, and outcomes you can measure.",
  ],
  currentRole: "Marketing & Brand Lead",
  education: "B.B.A · Marketing, 2024",
  languages: ["English", "Hindi", "Gujarati"],
  interests: ["Editorial photography", "Long-form essays", "Independent cinema", "Specialty coffee"],
};

export type Experience = {
  company: string;
  role: string;
  duration: string;
  location?: string;
  description: string;
  achievements: string[];
  skills: string[];
};

export const experiences: Experience[] = [
  {
    company: "Stealth Startup",
    role: "Marketing & Brand Lead",
    duration: "2025 — Present",
    location: "Remote",
    description:
      "Leading brand, content and growth for a consumer product launching in 2026. Owning narrative, identity, and full-funnel acquisition.",
    achievements: [
      "Built brand system from zero — identity, voice, web, packaging",
      "Designed pre-launch waitlist funnel — 12k signups in 9 weeks",
      "Hired and led a four-person content + design pod",
    ],
    skills: ["Brand Strategy", "Go-to-Market", "Content", "Design Direction"],
  },
  {
    company: "Independent",
    role: "Freelance Creative & Marketing Consultant",
    duration: "2023 — 2025",
    location: "Bangalore",
    description:
      "Worked with founders across D2C, hospitality and SaaS on positioning, campaign creative and launch playbooks.",
    achievements: [
      "Led 14 brand and campaign engagements across 3 industries",
      "Two clients raised seed rounds within 6 months of relaunch",
      "Shot and directed editorial campaigns for 6 D2C brands",
    ],
    skills: ["Positioning", "Campaigns", "Photography", "Copywriting"],
  },
  {
    company: "Early-stage agency",
    role: "Marketing Associate → Strategist",
    duration: "2022 — 2023",
    location: "Mumbai",
    description:
      "Joined as the second marketing hire; grew into strategy lead on three retainer accounts spanning lifestyle and fintech.",
    achievements: [
      "Owned editorial calendars across 5 social brands",
      "Grew one client's organic reach 7× in two quarters",
      "Built the agency's internal brief and reporting templates",
    ],
    skills: ["Social Strategy", "Editorial", "Reporting", "Client Leadership"],
  },
];

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category:
    | "Marketing"
    | "Branding"
    | "Photography"
    | "Videography"
    | "Creative"
    | "Business"
    | "Personal";
  year: string;
  client?: string;
  role?: string;
  tags: string[];
  featured?: boolean;
  cover: string; // gradient or image url
};

export const projects: Project[] = [
  {
    slug: "noir-coffee",
    title: "Noir Coffee Co.",
    subtitle: "Brand identity & launch campaign",
    description:
      "End-to-end brand system and launch for a specialty coffee label — from naming and identity to packaging, web and the launch film.",
    category: "Branding",
    year: "2025",
    client: "Noir Coffee",
    role: "Creative Director",
    tags: ["Identity", "Packaging", "Web", "Film"],
    featured: true,
    cover: "linear-gradient(135deg,#1a0d0d 0%,#3a1a1a 60%,#5a1f1f 100%)",
  },
  {
    slug: "atlas-fintech",
    title: "Atlas Fintech",
    subtitle: "Positioning & launch playbook",
    description:
      "Repositioned a Series A fintech for an international market — new messaging, sales narrative, and a 90-day launch playbook.",
    category: "Marketing",
    year: "2024",
    client: "Atlas",
    role: "Strategy Lead",
    tags: ["Positioning", "GTM", "Content"],
    featured: true,
    cover: "linear-gradient(135deg,#0f1115 0%,#1c1f27 100%)",
  },
  {
    slug: "kinfolk-essays",
    title: "Kinfolk Essays",
    subtitle: "Editorial photo series",
    description:
      "An ongoing personal photo series documenting craftspeople across western India — published as quarterly editorial drops.",
    category: "Photography",
    year: "2024",
    role: "Photographer · Editor",
    tags: ["Editorial", "Portrait", "Long-form"],
    featured: true,
    cover: "linear-gradient(135deg,#161616 0%,#2a2a2a 100%)",
  },
  {
    slug: "soleil-film",
    title: "Soleil — Short Film",
    subtitle: "Direction & cinematography",
    description:
      "Co-directed a 7-minute short on memory and migration. Selected for two regional festivals.",
    category: "Videography",
    year: "2024",
    role: "Co-director",
    tags: ["Film", "Cinematography"],
    cover: "linear-gradient(135deg,#1a1410 0%,#3b2418 100%)",
  },
  {
    slug: "harbour-house",
    title: "Harbour House",
    subtitle: "Hospitality launch campaign",
    description:
      "Pre-opening campaign for a boutique guesthouse — brand voice, photography, and a launch waitlist that filled the first two months.",
    category: "Marketing",
    year: "2024",
    client: "Harbour House",
    tags: ["Hospitality", "Campaign", "Photography"],
    cover: "linear-gradient(135deg,#101418 0%,#1f2933 100%)",
  },
  {
    slug: "muse-cosmetics",
    title: "Muse Cosmetics",
    subtitle: "D2C launch creative",
    description:
      "Product photography, creator program and paid creative system for a clean-beauty launch.",
    category: "Creative",
    year: "2023",
    client: "Muse",
    tags: ["D2C", "Creative System", "Creators"],
    cover: "linear-gradient(135deg,#180f12 0%,#3a1820 100%)",
  },
];

export const photography = {
  albums: [
    { title: "Kinfolk Essays", count: 24, year: "2024", gradient: "linear-gradient(135deg,#161616,#2a2a2a)" },
    { title: "Mumbai After Rain", count: 18, year: "2024", gradient: "linear-gradient(135deg,#0f1418,#1d2a33)" },
    { title: "Studio Portraits, Vol. I", count: 12, year: "2023", gradient: "linear-gradient(135deg,#1a0f0f,#3a1a1a)" },
    { title: "Quiet Interiors", count: 16, year: "2023", gradient: "linear-gradient(135deg,#171513,#2d2823)" },
  ],
};

export const videography = {
  reels: [
    { title: "Noir — Launch Film", duration: "1:24", year: "2025" },
    { title: "Soleil — Short Film", duration: "7:02", year: "2024" },
    { title: "Harbour House — Teaser", duration: "0:45", year: "2024" },
    { title: "Kinfolk — Volume II", duration: "2:18", year: "2024" },
  ],
};

export const achievements = [
  { year: "2025", title: "Speaker — Brand & Storytelling Summit", body: "Invited talk on independent brand-building." },
  { year: "2024", title: "Festival selection — Soleil", body: "Short film selected for two regional film festivals." },
  { year: "2024", title: "Top 30 under 25 — Regional Marketing", body: "Recognised in a regional marketing 30-under-25 list." },
  { year: "2023", title: "Campaign of the Year nominee", body: "Nominated for an industry campaign award for D2C work." },
];

export const certifications = [
  { name: "Google Ads — Search", issuer: "Google", year: "2024" },
  { name: "Meta Blueprint", issuer: "Meta", year: "2024" },
  { name: "HubSpot Content Marketing", issuer: "HubSpot", year: "2023" },
  { name: "Brand Strategy Intensive", issuer: "IDEO U", year: "2023" },
];

export const skills = [
  { group: "Strategy", items: ["Brand strategy", "Positioning", "Go-to-market", "Research"] },
  { group: "Creative", items: ["Creative direction", "Art direction", "Copywriting", "Editorial"] },
  { group: "Craft", items: ["Photography", "Cinematography", "Editing", "Design systems"] },
  { group: "Growth", items: ["Content strategy", "Paid social", "Lifecycle", "Analytics"] },
];

export const testimonials = [
  {
    quote:
      "Meet brings the rare combination of strategic clarity and editorial taste. He turned our launch from a checklist into a story people remembered.",
    author: "Founder, D2C Coffee Brand",
  },
  {
    quote:
      "He doesn't just execute — he sharpens the brief. Our positioning is the clearest it's ever been.",
    author: "CEO, Series A Fintech",
  },
  {
    quote:
      "A genuine creative partner. The kind of collaborator who improves the work of everyone around him.",
    author: "Head of Marketing, Hospitality Group",
  },
];
