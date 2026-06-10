import SectionWrapper from "./SectionWrapper";

interface Achievement {
  title: string;
  description: string;
  category: string;
  icon: string;
  highlight?: boolean;
}

const achievements: Achievement[] = [
  {
    title: "2nd Runner-up — ICPEP Breadboarding Competition",
    description:
      "Placed 2nd Runner-up in the ICPEP Breadboarding Competition Region III, demonstrating excellence in hardware circuit design and electronics under competition conditions.",
    category: "Competition Award",
    icon: "🥉",
    highlight: true,
  },
  {
    title: "DICT HACK4GOV 2025 Finalist",
    description:
      "Competed in the DICT national government hackathon (Region III), developing a tech-driven solution for public service improvement.",
    category: "Hackathon",
    icon: "🚀",
  },
  {
    title: "Trend Micro uCTF 2025 Participant",
    description:
      "Successfully competed in Trend Micro's university-level Capture the Flag cybersecurity challenge, tackling real-world offensive and defensive security scenarios.",
    category: "Cybersecurity",
    icon: "🔐",
  },
  {
    title: "Capstone Project Excellence",
    description:
      "Developed an AI-Based Intelligent Door System using YOLOv8, InsightFace, and Firebase — a fully functional research-grade access control system.",
    category: "Academic",
    icon: "🤖",
  },
];

const techHighlights = [
  {
    label: "AI / Computer Vision",
    items: ["YOLOv8", "OpenCV", "InsightFace"],
    color: "indigo",
  },
  {
    label: "Embedded Systems",
    items: ["Arduino Uno", "Raspberry Pi", "ESP32"],
    color: "violet",
  },
  {
    label: "Cybersecurity",
    items: ["CTF Competitor", "DICT Hackathon", "Security Conferences"],
    color: "cyan",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <SectionWrapper>
          <div className="mb-16">
            <p className="text-indigo-600 font-mono text-sm mb-2 tracking-wider">
              06. Achievements
            </p>
            <h2 className="text-4xl font-bold text-slate-900">
              Achievements &amp; Recognition
            </h2>
            <p className="text-slate-500 mt-3 max-w-xl text-base">
              Competitions, awards, and milestones that reflect my drive to
              apply skills beyond the classroom.
            </p>
          </div>
        </SectionWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Achievements list */}
          <div className="lg:col-span-2">
            <SectionWrapper>
              <h3 className="font-bold text-slate-800 text-lg mb-6 flex items-center gap-2">
                <span className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center text-sm">
                  🏆
                </span>
                Awards &amp; Recognitions
              </h3>
            </SectionWrapper>

            <div className="space-y-4">
              {achievements.map((achievement, i) => (
                <SectionWrapper key={i} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <div
                    className={`flex items-start gap-4 rounded-xl p-4 border transition-colors ${
                      achievement.highlight
                        ? "bg-amber-50 border-amber-200 hover:border-amber-300"
                        : "bg-slate-50 border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/30"
                    }`}
                  >
                    <span className="text-2xl flex-shrink-0 mt-0.5">
                      {achievement.icon}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <p className="font-semibold text-slate-800 text-sm leading-tight">
                          {achievement.title}
                        </p>
                        {achievement.highlight && (
                          <span className="bg-amber-200 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                            Award
                          </span>
                        )}
                      </div>
                      <p className="text-indigo-600 text-xs font-medium mb-1">
                        {achievement.category}
                      </p>
                      <p className="text-slate-500 text-xs leading-relaxed">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </SectionWrapper>
              ))}
            </div>
          </div>

          {/* Technical expertise sidebar */}
          <div>
            <SectionWrapper delay={2}>
              <h3 className="font-bold text-slate-800 text-lg mb-6 flex items-center gap-2">
                <span className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-sm">
                  💡
                </span>
                Technical Focus
              </h3>

              <div className="space-y-4">
                {techHighlights.map((group) => (
                  <div
                    key={group.label}
                    className="bg-slate-50 rounded-xl p-4 border border-slate-100"
                  >
                    <p className="text-slate-700 font-semibold text-sm mb-3">
                      {group.label}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="bg-white border border-slate-200 text-slate-600 text-xs px-2.5 py-1 rounded-lg"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Open to work CTA */}
              <div className="mt-5 bg-indigo-50 rounded-xl p-5 border border-indigo-100">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full" />
                  <p className="text-slate-800 font-semibold text-sm">
                    Open to Work
                  </p>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed mb-3">
                  Looking for full-time roles in AI engineering, embedded
                  systems, or software development.
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium px-3 py-2 rounded-lg transition-colors"
                >
                  Contact Me
                </a>
              </div>
            </SectionWrapper>
          </div>
        </div>
      </div>
    </section>
  );
}
