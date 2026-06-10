import SectionWrapper from "./SectionWrapper";

interface Project {
  id: number;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  bullets: string[];
  tags: string[];
  github: string;
  demo: string | null;
  accentColor: string;
  featured: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: "AURA — AI-Based Uniform Detection & Facial Recognition Assistance System",
    subtitle: "Capstone Project — Developer",
    period: "November 2025 – June 2026",
    description:
      "A smart access control system for Dr. Yanga's Colleges that uses computer vision and AI to verify individuals before granting entry. Combines real-time uniform detection and facial recognition to ensure only authorized personnel can unlock the door.",
    bullets: [
      "Developed real-time uniform detection using YOLOv8 and OpenCV from live camera feeds.",
      "Integrated facial recognition using InsightFace with Firebase for identity verification.",
      "Enabled automatic door unlocking only when both uniform and face checks pass.",
    ],
    tags: ["YOLOv8", "InsightFace", "OpenCV", "Python", "Firebase"],
    github: "https://github.com/Mark0017",
    demo: null,
    accentColor: "from-indigo-500 to-violet-600",
    featured: true,
  },
  {
    id: 2,
    title: "CHatCommIoT — Electronic Jeepney Monitoring System",
    subtitle: "Collaborative Project — Developer",
    period: "2025",
    description:
      "An AI and IoT-powered fleet tracking system that monitors electronic jeepney proximity and passenger capacity in real time, helping operators and commuters make informed decisions.",
    bullets: [
      "Built edge node scripts on Raspberry Pi for live jeepney proximity and capacity detection.",
      "Integrated Convex as the real-time backend for instant data sync across the fleet.",
      "Developed isolated dev sandboxes per contributor to safely test without affecting production.",
    ],
    tags: ["Convex", "TypeScript", "Python", "Raspberry Pi", "IoT", "Next.js"],
    github: "https://github.com/soraqx/commi",
    demo: null,
    accentColor: "bg-emerald-500",
    featured: false,
  },
  {
    id: 3,
    title: "Bel-Air Residences Website",
    subtitle: "OJT Project — Developer",
    period: "2026",
    description:
      "A contemporary real estate landing page showcasing Bel-Air Residences with dedicated house model pages, an amenities carousel, site location section, and an inquiry contact form.",
    bullets: [
      "Built a modular Next.js app with individual pages per house model (Athena, Samantha, Alendra).",
      "Implemented interactive amenities and nearby facilities carousels.",
      "Deployed on Vercel with fully responsive design and TypeScript throughout.",
    ],
    tags: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Vercel"],
    github: "https://github.com/Mark0017/Bel-Air-Residences-Website-OJT-2026",
    demo: null,
    accentColor: "bg-cyan-500",
    featured: false,
  },
  {
    id: 4,
    title: "Condev Property Developer Website",
    subtitle: "OJT Project — Developer",
    period: "2026",
    description:
      "A polished real estate marketing site for Condev featuring project showcases, client testimonials, a careers section, and Google Sheets-integrated contact and job application forms.",
    bullets: [
      "Built full Next.js marketing site with hero, projects showcase, testimonials, and careers sections.",
      "Integrated contact and job application forms with Google Sheets for seamless data collection.",
      "Deployed live on Vercel with responsive layout and React Icons / Lucide React.",
    ],
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Vercel", "Lucide React"],
    github: "https://github.com/Mark0017/Condev-Website-OJT-2026",
    demo: "https://condev-website-ojt-2026.vercel.app",
    accentColor: "bg-violet-500",
    featured: false,
  },
  {
    id: 5,
    title: "Uniform Detection Module",
    subtitle: "Capstone Module — Developer",
    period: "November 2023 – December 2023",
    description:
      "A focused computer vision module for real-time uniform detection — the foundational security layer of the AURA access control system. Classifies authorized uniforms from live camera feeds.",
    bullets: [
      "Trained a YOLOv8 model to detect and classify authorized vs. unauthorized uniforms.",
      "Processed live camera streams using OpenCV for real-time classification.",
    ],
    tags: ["YOLOv8", "OpenCV", "Python"],
    github: "https://github.com/Mark0017",
    demo: null,
    accentColor: "bg-indigo-400",
    featured: false,
  },
];

function GitHubIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.featured)!;
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <SectionWrapper>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-16">
            <div>
              <p className="text-indigo-600 font-mono text-sm mb-2 tracking-wider">
                03. Projects
              </p>
              <h2 className="text-4xl font-bold text-slate-900">
                Technical Projects
              </h2>
              <p className="text-slate-500 mt-3 max-w-lg text-base">
                Hands-on projects spanning AI, computer vision, IoT, and
                full-stack web development — built in school, OJT, and
                collaborative settings.
              </p>
            </div>
            <a
              href="https://github.com/Mark0017"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium text-sm transition-colors flex-shrink-0"
            >
              <GitHubIcon />
              github.com/Mark0017
            </a>
          </div>
        </SectionWrapper>

        {/* Featured project */}
        <SectionWrapper>
          <div className="bg-white rounded-2xl border border-slate-200 p-8 mb-6 card-hover shadow-sm">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              {/* Visual */}
              <div
                className={`w-full lg:w-64 h-44 bg-gradient-to-br ${featured.accentColor} rounded-xl flex-shrink-0 flex flex-col items-center justify-center gap-3 p-6`}
              >
                <svg className="w-12 h-12 text-white opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <div className="text-center">
                  <p className="text-white/80 text-xs font-mono tracking-wider">FACE + UNIFORM</p>
                  <p className="text-white/60 text-[10px] font-mono">AI ACCESS CONTROL</p>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="bg-indigo-50 text-indigo-600 text-xs font-semibold px-3 py-1 rounded-full border border-indigo-100">
                    Capstone Project
                  </span>
                  <span className="text-slate-400 text-xs font-mono">{featured.period}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">{featured.title}</h3>
                <p className="text-indigo-600 text-sm font-medium mb-3">{featured.subtitle}</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{featured.description}</p>

                <ul className="space-y-1.5 mb-5">
                  {featured.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-500 text-sm">
                      <svg className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-5">
                  {featured.tags.map((tag) => (
                    <span key={tag} className="bg-slate-100 text-slate-700 text-xs font-medium px-2.5 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={featured.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-700 hover:text-indigo-600 text-sm font-medium transition-colors"
                >
                  <GitHubIcon />
                  View on GitHub
                </a>
              </div>
            </div>
          </div>
        </SectionWrapper>

        {/* Other projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {rest.map((project, i) => (
            <SectionWrapper key={project.id} delay={((i % 2) + 1) as 1 | 2}>
              <div className="h-full bg-white rounded-2xl border border-slate-200 p-6 card-hover shadow-sm flex flex-col">
                <div className={`h-1.5 w-12 rounded-full mb-5 ${project.accentColor}`} />

                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-bold text-slate-900 text-base">{project.title}</h3>
                </div>
                <p className="text-indigo-600 text-sm font-medium mb-0.5">{project.subtitle}</p>
                <p className="text-slate-400 text-xs font-mono mb-3">{project.period}</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

                <ul className="space-y-1.5 mb-4">
                  {project.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-slate-500 text-xs">
                      <svg className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-500 hover:text-indigo-600 text-sm transition-colors"
                  >
                    <GitHubIcon />
                    Code
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate-500 hover:text-indigo-600 text-sm transition-colors"
                    >
                      <ExternalLinkIcon />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </SectionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
