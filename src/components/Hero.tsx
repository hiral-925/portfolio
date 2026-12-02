"use client";
import {
  ArrowRight,
  Mail,
  Download,
  Code2,
  Layers,
  Server,
  Database,
  Briefcase,
  FolderKanban,
  Terminal,
  MapPin,
} from "lucide-react";
import { useEffect, useState } from "react";

const roles = [
  "MERN Stack Developer",
  "Node.js Backend Specialist",
  "NestJS Expert",
  "Full Stack Engineer",
  "API Architect",
];

const stats = [
  { value: "2+", label: "Years Experience", Icon: Briefcase },
  { value: "10+", label: "Projects Delivered", Icon: FolderKanban },
  { value: "5+", label: "Tech Stacks", Icon: Layers },
  { value: "∞", label: "Lines of Code", Icon: Code2 },
];

const profileRows = [
  { label: "Current Role", value: "MERN Stack Developer" },
  { label: "Organization", value: "Engineers Hut" },
  { label: "Backend Core", value: "Node.js · NestJS · Express" },
  { label: "Databases", value: "MongoDB · PostgreSQL · MySQL" },
  { label: "Frontend", value: "React.js · Next.js · TypeScript" },
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState(roles[0]);
  const [deleting, setDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(roles[0].length);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      }, 65);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      }, 32);
    } else {
      timeout = setTimeout(() => {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % roles.length);
      }, 220);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx]);

  return (
    <section className="min-h-screen flex flex-col justify-center relative overflow-hidden bg-white px-6 sm:px-12 lg:px-20 pt-28 pb-16">
      {/* Subtle architectural warm grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(45,29,20,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(45,29,20,0.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />
      {/* Soft warm porcelain radial wash */}
      <div className="absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#f4ece4]/70 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7">
            {/* Availability Badge */}
            <div className="opacity-0 animate-fade-in animate-delay-100 mb-6 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#faf7f3] border border-[#e6dad0] text-xs font-semibold text-[#4e3e34] tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#2f7a4d]" />
              Available for Full-Time &amp; Freelance Opportunities
            </div>

            {/* Greeting */}
            <p className="opacity-0 animate-fade-in animate-delay-150 text-[#7a695e] font-medium mb-2 text-base sm:text-lg">
              Hello, I&apos;m
            </p>

            {/* Name */}
            <h1 className="opacity-0 animate-fade-in animate-delay-200 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 leading-[1.05] text-[#1f1610]">
              Hiral <span className="text-[#7c4d31]">Thummar</span>
            </h1>

            {/* Dynamic Role */}
            <div className="opacity-0 animate-fade-in animate-delay-300 text-xl sm:text-2xl font-semibold text-[#5c3d2e] mb-6 min-h-[2.25rem] flex items-center">
              <span className="code-chip text-sm px-2.5 py-1 rounded-md bg-[#f4ece4] border border-[#e4d6c7] text-[#5c3d2e] mr-3 font-semibold">
                ROLE
              </span>
              <span>{displayed}</span>
              <span className="ml-0.5 inline-block w-0.5 h-6 bg-[#7c4d31] animate-[blink_0.9s_step-end_infinite]" />
            </div>

            {/* Description */}
            <p className="opacity-0 animate-fade-in animate-delay-400 text-[#4e3e34] text-base sm:text-lg max-w-2xl leading-relaxed mb-7">
              I specialize in{" "}
              <span className="text-[#1f1610] font-semibold">Node.js</span>{" "}
              &amp;{" "}
              <span className="text-[#1f1610] font-semibold">NestJS</span>{" "}
              backend engineering — building{" "}
              <span className="text-[#7c4d31] font-semibold">
                scalable REST APIs
              </span>
              ,{" "}
              <span className="text-[#5c3d2e] font-semibold">
                microservice architectures
              </span>
              , and{" "}
              <span className="text-[#7c4d31] font-semibold">
                reliable database systems
              </span>
              . Experienced in React &amp; Next.js for complete full-stack
              delivery.
            </p>

            {/* Core Stack Strip */}
            <div className="opacity-0 animate-fade-in animate-delay-500 flex items-center gap-2.5 mb-9 flex-wrap">
              {[
                { icon: <Server className="w-3.5 h-3.5" />, label: "Node.js" },
                { icon: <Code2 className="w-3.5 h-3.5" />, label: "NestJS" },
                {
                  icon: <Database className="w-3.5 h-3.5" />,
                  label: "MongoDB",
                },
                { icon: <Layers className="w-3.5 h-3.5" />, label: "Next.js" },
              ].map((tech) => (
                <span
                  key={tech.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#faf7f3] border border-[#e6dad0] text-[#4e3e34] code-chip font-medium"
                >
                  <span className="text-[#7c4d31]">{tech.icon}</span>
                  {tech.label}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="opacity-0 animate-fade-in animate-delay-600 flex flex-wrap gap-3.5 items-center">
              <a
                href="#projects"
                className="group btn-espresso inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm shadow-sm"
              >
                View My Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="/Hiral%20Thummar.pdf"
                download="Hiral_Thummar_Resume.pdf"
                className="btn-outline-brown inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm"
              >
                <Download className="w-4 h-4 text-[#7c4d31]" />
                Resume
              </a>

              <a
                href="#contact"
                className="btn-outline-brown inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm"
              >
                <Mail className="w-4 h-4 text-[#7c4d31]" />
                Let&apos;s Talk
              </a>

              <a
                href="https://linkedin.com/in/hiral-thummar-585643297/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="p-3.5 rounded-full bg-white border border-[#d6c6b6] text-[#4e3e34] hover:border-[#7c4d31] hover:bg-[#faf7f3] hover:text-[#1f1610] transition-all"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Executive Engineering Snapshot */}
          <div className="lg:col-span-5 opacity-0 animate-fade-in-right animate-delay-400">
            <div className="editorial-card overflow-hidden">
              <div className="bg-[#2d1d14] text-[#faf7f3] px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Terminal className="w-4 h-4 text-[#d9b99b]" />
                  <span className="text-sm font-semibold tracking-tight">
                    Engineering Profile
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-[#e8d8c8]">
                  <MapPin className="w-3.5 h-3.5" />
                  Gujarat, India
                </span>
              </div>

              <div className="p-6 divide-y divide-[#efe7de]">
                {profileRows.map((row) => (
                  <div
                    key={row.label}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-sm"
                  >
                    <span className="text-[#7a695e] font-medium shrink-0">
                      {row.label}
                    </span>
                    <span className="text-[#1f1610] font-semibold text-right">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="px-6 py-4 bg-[#faf7f3] border-t border-[#eae1d7] flex items-center justify-between text-xs text-[#6b5a4e]">
                <span>Focus: APIs, Auth, Caching &amp; Clean UI</span>
                <span className="font-semibold text-[#5c3d2e]">
                  BCA · 2024
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Stats Strip */}
        <div className="mt-14 pt-8 border-t border-[#eae1d7] grid grid-cols-2 sm:grid-cols-4 gap-4 opacity-0 animate-fade-in animate-delay-700">
          {stats.map((s) => (
            <div
              key={s.label}
              className="warm-surface px-5 py-4 flex items-center gap-4 hover:border-[#cbb8a5] transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-white border border-[#e6dad0] flex items-center justify-center text-[#5c3d2e] shrink-0">
                <s.Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[#1f1610] leading-none">
                  {s.value}
                </div>
                <div className="text-xs text-[#7a695e] font-medium mt-1">
                  {s.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
