"use client";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiNestjs,
  SiExpress,
  SiTypescript,
  SiRedux,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiPrisma,
  SiSocketdotio,
  SiRedis,
  SiFirebase,
  SiRazorpay,
  SiSequelize,
  SiJavascript,
  SiDocker,
} from "react-icons/si";
import {
  User,
  GraduationCap,
  Wrench,
  Database,
  Zap,
  LayoutGrid,
} from "lucide-react";
import { useState } from "react";

const skills = [
  { name: "React.js", Icon: SiReact, color: "#0e7490", level: 90, category: "Frontend" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#1f1610", level: 85, category: "Frontend" },
  { name: "TypeScript", Icon: SiTypescript, color: "#1d4ed8", level: 85, category: "Frontend" },
  { name: "JavaScript", Icon: SiJavascript, color: "#b48300", level: 92, category: "Frontend" },
  { name: "Redux", Icon: SiRedux, color: "#6d28d9", level: 80, category: "Frontend" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#15803d", level: 88, category: "Backend" },
  { name: "Express.js", Icon: SiExpress, color: "#1f1610", level: 88, category: "Backend" },
  { name: "NestJS", Icon: SiNestjs, color: "#be123c", level: 80, category: "Backend" },
  { name: "MongoDB", Icon: SiMongodb, color: "#15803d", level: 85, category: "Database" },
  { name: "MySQL", Icon: SiMysql, color: "#0369a1", level: 82, category: "Database" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#1e40af", level: 78, category: "Database" },
  { name: "Prisma", Icon: SiPrisma, color: "#1f1610", level: 75, category: "Database" },
  { name: "Sequelize", Icon: SiSequelize, color: "#0284c7", level: 78, category: "Database" },
  { name: "Redis", Icon: SiRedis, color: "#b91c1c", level: 72, category: "DevOps" },
  { name: "Docker", Icon: SiDocker, color: "#0369a1", level: 65, category: "DevOps" },
  { name: "Socket.io", Icon: SiSocketdotio, color: "#1f1610", level: 78, category: "Backend" },
  { name: "Firebase", Icon: SiFirebase, color: "#d97706", level: 80, category: "Backend" },
  { name: "Razorpay", Icon: SiRazorpay, color: "#1d4ed8", level: 82, category: "Backend" },
];

const categories = ["All", "Frontend", "Backend", "Database", "DevOps"];

const highlights = [
  {
    Icon: Wrench,
    title: "API Architecture",
    desc: "Designed 20+ RESTful APIs with role-based access control, JWT auth, 2FA, and rate limiting.",
  },
  {
    Icon: Database,
    title: "Database Mastery",
    desc: "Experienced in MongoDB, MySQL, PostgreSQL schema design, query optimization, and ORM usage (Mongoose, Prisma, TypeORM).",
  },
  {
    Icon: Zap,
    title: "Performance Focus",
    desc: "Implemented Redis caching, lazy loading, and code splitting to achieve sub-200ms API response times.",
  },
  {
    Icon: LayoutGrid,
    title: "Clean UI Components",
    desc: "Built 50+ reusable React/Next.js components following atomic design principles for scalable frontends.",
  },
];

const specialties = [
  "REST API Design",
  "Microservices",
  "Auth Systems",
  "Database Design",
  "Real-time Apps",
  "Payment Integration",
  "Data Visualization",
  "Performance Tuning",
];

export default function About() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section
      id="about"
      className="py-24 px-6 sm:px-12 lg:px-20 bg-[#faf7f3] border-y border-[#e8dfd5] relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* ── Header ── */}
        <div className="text-center mb-16 opacity-0 animate-fade-in animate-delay-100">
          <p className="section-label mb-3">Who I Am</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1f1610] tracking-tight mb-4">
            About <span className="text-[#7c4d31]">Me</span>
          </h2>
          <div className="w-14 h-1 bg-[#7c4d31] mx-auto rounded-full" />
        </div>

        {/* ── Bio + Highlights ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
          {/* Bio text */}
          <div className="opacity-0 animate-fade-in-left animate-delay-200 space-y-6">
            <div className="editorial-card p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#f4ece4] border border-[#e2d4c5] flex items-center justify-center text-[#5c3d2e]">
                  <User className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-bold text-[#1f1610]">My Story</h3>
              </div>

              <div className="space-y-4 text-[#4e3e34] leading-relaxed text-[15px]">
                <p>
                  I&apos;m{" "}
                  <span className="text-[#1f1610] font-semibold">
                    Hiral Thummar
                  </span>
                  , a passionate MERN Stack Developer currently building
                  enterprise-grade products at{" "}
                  <span className="text-[#7c4d31] font-semibold">
                    Engineers Hut
                  </span>
                  . I graduated with a BCA from{" "}
                  <span className="text-[#1f1610] font-medium">
                    Bhakta Kavi Narsinh Mehta University
                  </span>{" "}
                  in 2024.
                </p>
                <p>
                  My journey started with a deep curiosity for how the web works
                  — from the browser all the way to the database. Today I
                  architect{" "}
                  <span className="text-[#5c3d2e] font-semibold">
                    scalable REST APIs
                  </span>
                  , design{" "}
                  <span className="text-[#5c3d2e] font-semibold">
                    complex multi-database schemas
                  </span>
                  , and craft{" "}
                  <span className="text-[#5c3d2e] font-semibold">
                    performant React UIs
                  </span>{" "}
                  that power real-world applications.
                </p>
                <p>
                  I believe great software is built on three pillars:{" "}
                  <span className="text-[#1f1610] font-semibold">
                    clean architecture
                  </span>
                  ,{" "}
                  <span className="text-[#1f1610] font-semibold">
                    rigorous testing
                  </span>
                  , and{" "}
                  <span className="text-[#1f1610] font-semibold">
                    empathy for the end user
                  </span>
                  . I write code that future developers can rely on.
                </p>
                <p>
                  When I&apos;m not coding, I&apos;m exploring new backend
                  patterns, contributing to open-source, or leveling up my
                  system design knowledge.
                </p>
              </div>
            </div>

            {/* Education card */}
            <div className="editorial-card p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#f4ece4] border border-[#e2d4c5] flex items-center justify-center text-[#5c3d2e] shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[#1f1610] font-bold text-lg">
                  Bachelor of Computer Applications
                </div>
                <div className="text-[#7c4d31] font-semibold text-sm mt-0.5">
                  Bhakta Kavi Narsinh Mehta University
                </div>
                <div className="text-[#7a695e] text-sm mt-1">
                  Graduated 2024 · Junagadh, Gujarat
                </div>
              </div>
            </div>

            {/* What I do chips */}
            <div className="flex flex-wrap gap-2">
              {specialties.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 text-xs font-medium rounded-full bg-white border border-[#e2d6c8] text-[#4e3e34] hover:border-[#7c4d31] hover:text-[#1f1610] transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Highlights grid */}
          <div className="opacity-0 animate-fade-in-right animate-delay-300 grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
            {highlights.map((h, i) => (
              <div
                key={h.title}
                className="editorial-card p-6 flex flex-col gap-3.5 opacity-0 animate-scale-in hover:-translate-y-1 transition-transform duration-300"
                style={{ animationDelay: `${250 + i * 80}ms` }}
              >
                <div className="w-11 h-11 rounded-xl bg-[#f4ece4] border border-[#e2d4c5] flex items-center justify-center text-[#5c3d2e]">
                  <h.Icon className="w-5 h-5" />
                </div>
                <h4 className="text-[#1f1610] font-bold text-lg">{h.title}</h4>
                <p className="text-[#5c4d43] text-sm leading-relaxed">
                  {h.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Skills section ── */}
        <div className="opacity-0 animate-fade-in animate-delay-400">
          <div className="text-center mb-10">
            <p className="section-label mb-2">My Arsenal</p>
            <h3 className="text-3xl md:text-4xl font-extrabold text-[#1f1610]">
              Technical Skills
            </h3>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#2d1d14] text-[#faf7f3] shadow-sm"
                    : "bg-white border border-[#e2d6c8] text-[#5c4d43] hover:text-[#1f1610] hover:border-[#8c5a3c]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Skills grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filtered.map((skill, i) => (
              <div
                key={skill.name}
                className="skill-card editorial-card p-4 flex flex-col items-center gap-3 cursor-default group"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-[#faf7f3] border border-[#eee5dc] flex items-center justify-center">
                  <skill.Icon
                    className="w-7 h-7 transition-transform duration-300 group-hover:scale-110"
                    style={{ color: skill.color }}
                  />
                </div>
                <span className="font-semibold text-[#1f1610] text-sm tracking-tight text-center leading-tight">
                  {skill.name}
                </span>

                {/* Unified Brown Progress bar */}
                <div className="w-full h-1.5 bg-[#efe8df] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bar-fill bg-gradient-to-r from-[#5c3d2e] to-[#8c5a3c]"
                    style={{ "--fill-width": `${skill.level}%` } as React.CSSProperties}
                  />
                </div>
                <span className="text-xs font-medium text-[#7a695e]">
                  {skill.level}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
