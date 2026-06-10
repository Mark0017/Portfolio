import SectionWrapper from "./SectionWrapper";

interface EventItem {
  title: string;
  organization: string;
  type: "conference" | "ctf" | "hackathon" | "competition";
  result?: string;
  description: string;
}

const events: EventItem[] = [
  {
    title: "4th Cybersecurity Conference",
    organization: "Holy Angel University",
    type: "conference",
    description:
      "Attended the cybersecurity conference focusing on current threats, defense strategies, and emerging security technologies in the Philippine IT landscape.",
  },
  {
    title: "Trend Micro uCTF 2025",
    organization: "Trend Micro",
    type: "ctf",
    result: "Competitor",
    description:
      "Participated in Trend Micro's university-level Capture the Flag competition, tackling cybersecurity challenges spanning web exploitation, forensics, and reverse engineering.",
  },
  {
    title: "DICT HACK4GOV 2025 Region III",
    organization: "Department of Information and Communications Technology",
    type: "hackathon",
    result: "Competitor",
    description:
      "Competed in the DICT government hackathon (Region III), developing technology solutions aimed at improving public services and government efficiency.",
  },
  {
    title: "ICPEP Breadboarding Competition Region III",
    organization: "Institute of Computer Engineers of the Philippines",
    type: "competition",
    result: "2nd Runner-up",
    description:
      "Placed 2nd Runner-up in the regional breadboarding competition, demonstrating hands-on electronics and circuit design skills under timed competition conditions.",
  },
];

const typeConfig = {
  conference: {
    label: "Conference",
    color: "bg-blue-50 text-blue-600 border-blue-100",
    icon: "🎤",
  },
  ctf: {
    label: "CTF",
    color: "bg-red-50 text-red-600 border-red-100",
    icon: "🔐",
  },
  hackathon: {
    label: "Hackathon",
    color: "bg-violet-50 text-violet-600 border-violet-100",
    icon: "🚀",
  },
  competition: {
    label: "Competition",
    color: "bg-amber-50 text-amber-600 border-amber-100",
    icon: "🏆",
  },
};

export default function Training() {
  return (
    <section id="training" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <SectionWrapper>
          <div className="mb-16">
            <p className="text-indigo-600 font-mono text-sm mb-2 tracking-wider">
              05. Events
            </p>
            <h2 className="text-4xl font-bold text-slate-900">
              Conferences &amp; Competitions
            </h2>
            <p className="text-slate-500 mt-3 max-w-xl text-base">
              Events I&apos;ve participated in — from cybersecurity challenges and
              government hackathons to hardware competitions.
            </p>
          </div>
        </SectionWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {events.map((item, i) => {
            const config = typeConfig[item.type];
            return (
              <SectionWrapper key={i} delay={((i % 2) + 1) as 1 | 2}>
                <div className="h-full bg-white rounded-2xl border border-slate-200 p-6 card-hover shadow-sm flex flex-col">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">{config.icon}</span>
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${config.color}`}
                      >
                        {config.label}
                      </span>
                    </div>
                    {item.result && (
                      <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-full flex-shrink-0 ${
                          item.result === "2nd Runner-up"
                            ? "bg-amber-50 text-amber-700 border border-amber-200"
                            : "bg-slate-100 text-slate-600 border border-slate-200"
                        }`}
                      >
                        {item.result}
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-slate-900 text-base mb-1">
                    {item.title}
                  </h3>
                  <p className="text-indigo-600 text-sm font-medium mb-3">
                    {item.organization}
                  </p>
                  <p className="text-slate-600 text-sm leading-relaxed flex-1">
                    {item.description}
                  </p>
                </div>
              </SectionWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
