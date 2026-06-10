import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-900 flex items-center relative overflow-hidden pt-16"
    >
      {/* Background decorative blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-indigo-600 rounded-full opacity-[0.06] blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-600 rounded-full opacity-[0.06] blur-3xl" />
        <div className="absolute top-2/3 left-1/4 w-64 h-64 bg-cyan-500 rounded-full opacity-[0.05] blur-3xl" />
      </div>

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 py-24 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text content */}
          <div>
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-full px-4 py-1.5 mb-8">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-green-400 text-xs font-mono">
                Open to Work — Fresh Graduate
              </span>
            </div>

            <p className="text-indigo-400 font-mono text-sm mb-3 tracking-wider">
              Hi, I&apos;m
            </p>

            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-3 leading-tight tracking-tight">
              Mark Dave
              <br />
              <span className="gradient-text">Zepeda</span>
            </h1>

            <div className="flex items-center gap-3 mb-7">
              <div className="h-0.5 w-10 bg-indigo-500 rounded-full" />
              <p className="text-slate-400 text-base lg:text-lg">
                Computer Engineering Graduate
              </p>
            </div>

            <p className="text-slate-400 text-base leading-relaxed mb-9 max-w-lg">
              BS Computer Engineering graduate specializing in AI, computer
              vision, and embedded systems. I build intelligent systems that
              bridge the physical and digital worlds — from real-time face
              recognition to IoT solutions.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3 mb-10">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-indigo-900/50 hover:-translate-y-0.5"
              >
                View My Projects
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-slate-600 hover:border-indigo-500 text-slate-300 hover:text-indigo-400 font-medium px-6 py-3 rounded-xl transition-all hover:-translate-y-0.5"
              >
                Get In Touch
              </a>
            </div>

            {/* Social links */}
            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/Mark0017"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-xl border border-slate-700 hover:border-indigo-500 flex items-center justify-center text-slate-400 hover:text-indigo-400 transition-all hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/dave.0107"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-xl border border-slate-700 hover:border-indigo-500 flex items-center justify-center text-slate-400 hover:text-indigo-400 transition-all hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/is.itdave/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl border border-slate-700 hover:border-indigo-500 flex items-center justify-center text-slate-400 hover:text-indigo-400 transition-all hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://x.com/Mark41225"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="w-10 h-10 rounded-xl border border-slate-700 hover:border-indigo-500 flex items-center justify-center text-slate-400 hover:text-indigo-400 transition-all hover:-translate-y-0.5"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.259 5.63L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
                </svg>
              </a>
              <a
                href="mailto:davezepeda043@gmail.com"
                aria-label="Email"
                className="w-10 h-10 rounded-xl border border-slate-700 hover:border-indigo-500 flex items-center justify-center text-slate-400 hover:text-indigo-400 transition-all hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right — Profile Photo */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Glow behind photo */}
              <div className="absolute inset-0 bg-indigo-600 rounded-3xl blur-3xl opacity-20 scale-90 translate-y-4" />

              {/* Photo frame */}
              <div className="relative w-72 h-80 rounded-3xl overflow-hidden border border-slate-700 shadow-2xl animate-float">
                <Image
                  src="/images/dave-pic.jpg"
                  alt="Mark Dave G. Zepeda"
                  fill
                  className="object-cover object-center"
                  priority
                />

                {/* Gradient overlay at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent" />

                {/* Name overlay */}
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="text-white font-bold text-base leading-tight">
                    Mark Dave G. Zepeda
                  </p>
                  <p className="text-slate-300 text-xs mt-0.5">
                    BS Computer Engineering
                  </p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-green-400 text-xs font-mono">
                      Open to Work
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-3 -right-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-indigo-900/50">
                Fresh Graduate
              </div>
              <div className="absolute -bottom-3 -left-4 bg-slate-800 text-slate-300 text-xs px-3 py-1.5 rounded-full border border-slate-600 shadow-lg flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                AI &amp; IoT Builder
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center mt-20 gap-2">
          <span className="text-slate-600 text-xs font-mono tracking-widest">
            scroll down
          </span>
          <div className="w-5 h-8 border border-slate-700 rounded-full flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-indigo-500 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
