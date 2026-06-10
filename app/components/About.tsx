import Image from "next/image";
import SectionWrapper from "./SectionWrapper";

const stats = [
  { label: "Projects Built", value: "5+" },
  { label: "Competitions", value: "4" },
  { label: "Technologies", value: "15+" },
  { label: "Years Learning", value: "3+" },
];

const tags = [
  "📍 Bocaue, Bulacan",
  "🎓 BS Computer Engineering",
  "🏫 Dr. Yanga Colleges Inc.",
  "🤖 AI & Computer Vision",
  "💡 Embedded Systems",
  "🏆 Competition Finalist",
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <SectionWrapper>
          <div className="mb-16">
            <p className="text-indigo-600 font-mono text-sm mb-2 tracking-wider">
              01. About Me
            </p>
            <h2 className="text-4xl font-bold text-slate-900">Who I Am</h2>
          </div>
        </SectionWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Left: Bio */}
          <SectionWrapper>
            <div className="space-y-4 text-slate-600 leading-relaxed text-base">
              <p>
                I&apos;m a fresh{" "}
                <strong className="text-slate-800">
                  Computer Engineering graduate
                </strong>{" "}
                from Dr. Yanga Colleges Inc. with a strong passion for
                artificial intelligence, computer vision, and embedded systems.
                My work focuses on building intelligent, real-world solutions
                that solve meaningful problems.
              </p>
              <p>
                During my studies, I developed an{" "}
                <strong className="text-slate-800">
                  AURA — AI-Based Uniform Detection & Facial Recognition Assistance System
                </strong>{" "}
                as my capstone project — a real-time access control system using
                YOLOv8 for uniform detection and InsightFace for facial
                recognition, powered by Firebase. I enjoy pushing the
                boundaries of what embedded systems and AI can achieve together.
              </p>
              <p>
                Beyond academics, I&apos;ve competed in cybersecurity CTFs,
                hackathons, and hardware competitions, including placing{" "}
                <strong className="text-slate-800">2nd Runner-up</strong> in
                the ICPEP Breadboarding Competition Region III. I thrive in
                challenging environments and am always looking for the next
                problem to solve.
              </p>
            </div>

            {/* Tags */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-white border border-slate-200 text-slate-700 text-sm px-4 py-2 rounded-full shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </SectionWrapper>

          {/* Right: Profile card + stats */}
          <SectionWrapper delay={2}>
            {/* Profile summary card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-5 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 shadow-md shadow-indigo-100">
                  <Image
                    src="/images/dave-pic.jpg"
                    alt="Mark Dave G. Zepeda"
                    fill
                    className="object-cover object-center"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-lg">
                    Mark Dave G. Zepeda
                  </h3>
                  <p className="text-slate-500 text-sm">
                    Computer Engineering Graduate
                  </p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="w-2 h-2 bg-green-400 rounded-full" />
                    <span className="text-green-600 text-xs font-medium">
                      Open to Work
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm text-center card-hover"
                >
                  <p className="text-3xl font-bold text-indigo-600">
                    {stat.value}
                  </p>
                  <p className="text-slate-500 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </SectionWrapper>
        </div>
      </div>
    </section>
  );
}
