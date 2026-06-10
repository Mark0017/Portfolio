import SectionWrapper from "./SectionWrapper";

interface EducationItem {
  degree: string;
  school: string;
  period: string;
  description: string;
  highlights: string[];
  current?: boolean;
}

const education: EducationItem[] = [
  {
    degree: "Bachelor of Science in Computer Engineering",
    school: "Dr. Yanga Colleges Inc.",
    period: "August 2022 — 2025",
    description:
      "Graduated with a BS in Computer Engineering, specializing in AI systems, embedded hardware, and software development. Completed a capstone project on AI-powered access control using real-time computer vision.",
    highlights: [
      "Capstone: AI-Based Intelligent Door System using YOLOv8, InsightFace & Firebase",
      "Relevant Coursework: Data Structures, Digital Systems, Embedded Systems, OOP, Database Management, Computer Networks",
      "Participated in inter-regional breadboarding, hackathon, and cybersecurity competitions",
      "Member of ICPEP (Institute of Computer Engineers of the Philippines)",
    ],
    current: false,
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <SectionWrapper>
          <div className="mb-16">
            <p className="text-indigo-600 font-mono text-sm mb-2 tracking-wider">
              04. Education
            </p>
            <h2 className="text-4xl font-bold text-slate-900">
              Academic Background
            </h2>
            <p className="text-slate-500 mt-3 max-w-xl text-base">
              My formal education, providing the technical foundation and
              practical experience behind my work in AI and embedded systems.
            </p>
          </div>
        </SectionWrapper>

        <div className="max-w-3xl">
          <div className="relative border-l-2 border-slate-200 pl-8 space-y-10">
            {education.map((item, i) => (
              <SectionWrapper key={i} delay={1}>
                <div className="relative timeline-item">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="font-bold text-slate-900 text-lg leading-tight">
                      {item.degree}
                    </h3>
                    <span className="bg-emerald-50 text-emerald-600 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-emerald-100">
                      Graduate
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <p className="text-indigo-600 font-medium text-sm">
                      {item.school}
                    </p>
                    <span className="text-slate-300">•</span>
                    <p className="text-slate-500 text-sm font-mono">
                      {item.period}
                    </p>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <ul className="space-y-2">
                    {item.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-2 text-slate-500 text-sm">
                        <svg className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </SectionWrapper>
            ))}

            {/* Origin point */}
            <SectionWrapper delay={2}>
              <div className="relative">
                <div
                  className="absolute -left-[33px] top-0 w-4 h-4 rounded-full border-2 border-slate-300 bg-white"
                />
                <p className="text-slate-400 text-xs font-mono ml-2">
                  Started coding journey in 2022 🌱
                </p>
              </div>
            </SectionWrapper>
          </div>
        </div>
      </div>
    </section>
  );
}
