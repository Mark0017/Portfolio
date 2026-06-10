import SectionWrapper from "./SectionWrapper";

interface SkillCategory {
  name: string;
  icon: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    name: "Programming Languages",
    icon: "💻",
    skills: ["C", "C++", "Python", "Java", "JavaScript", "TypeScript", "SQL"],
  },
  {
    name: "Web & Frontend",
    icon: "🌐",
    skills: ["HTML", "CSS", "PHP", "React", "Next.js", "Tailwind CSS"],
  },
  {
    name: "Databases",
    icon: "🗄️",
    skills: ["MySQL", "PostgreSQL", "Supabase", "Convex", "Firebase"],
  },
  {
    name: "AI & Computer Vision",
    icon: "🤖",
    skills: ["YOLOv8", "OpenCV", "InsightFace"],
  },
  {
    name: "Embedded Systems",
    icon: "🔧",
    skills: ["Raspberry Pi", "Arduino Uno", "ESP32", "IoT"],
  },
  {
    name: "Tools & Deployment",
    icon: "🛠️",
    skills: ["Git", "GitHub", "Vercel", "VS Code", "Linux"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <SectionWrapper>
          <div className="mb-16">
            <p className="text-indigo-600 font-mono text-sm mb-2 tracking-wider">
              02. Skills
            </p>
            <h2 className="text-4xl font-bold text-slate-900">Tech Stack</h2>
            <p className="text-slate-500 mt-3 max-w-xl text-base">
              Technologies and tools I&apos;ve built with — spanning full-stack
              web development, AI, databases, and embedded systems.
            </p>
          </div>
        </SectionWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, i) => (
            <SectionWrapper
              key={category.name}
              delay={((i % 3) + 1) as 1 | 2 | 3}
            >
              <div className="h-full bg-slate-50 rounded-2xl p-6 border border-slate-100 card-hover">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-2xl">{category.icon}</span>
                  <h3 className="font-semibold text-slate-800 text-base">
                    {category.name}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-white border border-slate-200 text-slate-700 text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm hover:border-indigo-300 hover:text-indigo-700 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </SectionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
