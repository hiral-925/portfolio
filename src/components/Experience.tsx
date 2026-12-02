"use client";
import { Briefcase, CheckCircle2, MapPin, Calendar } from "lucide-react";

const experiences = [
  {
    role: "MERN Stack Developer",
    company: "Engineers Hut",
    duration: "Aug 2024 – Present",
    type: "Full-Time",
    location: "India (Remote)",
    responsibilities: [
      "Designed and developed scalable backend services using Node.js & Express.js, handling 10,000+ requests/day.",
      "Implemented secure authentication flows including JWT, role-based access control (RBAC), and two-factor authentication (2FA).",
      "Integrated Firebase Cloud Messaging (FCM) for push notifications across web and mobile platforms.",
      "Integrated Razorpay payment gateway for seamless and secure online transactions.",
      "Designed complex relational schemas in MySQL and PostgreSQL using Sequelize and Prisma ORMs.",
      "Built and optimized MongoDB collections with Mongoose for NoSQL data management.",
      "Developed reusable, accessible React.js component libraries following atomic design principles.",
      "Collaborated with cross-functional teams (designers, PMs) using Agile/Scrum methodology.",
      "Implemented Redis caching strategies that reduced average API response time by ~40%.",
      "Delivered features for 4+ client-facing products including food delivery, music streaming, and analytics platforms.",
    ],
    tech: [
      "Node.js",
      "Express.js",
      "React.js",
      "Next.js",
      "NestJS",
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "Redis",
      "Firebase",
      "Razorpay",
      "TypeScript",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-6 sm:px-12 lg:px-20 bg-white relative"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 opacity-0 animate-fade-in animate-delay-100">
          <p className="section-label mb-3">Career</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1f1610] tracking-tight mb-4 flex items-center justify-center gap-3">
            <span className="w-11 h-11 rounded-xl bg-[#f4ece4] border border-[#e2d4c5] inline-flex items-center justify-center text-[#5c3d2e]">
              <Briefcase className="w-5 h-5" />
            </span>
            <span>
              Work <span className="text-[#7c4d31]">Experience</span>
            </span>
          </h2>
          <div className="w-14 h-1 bg-[#7c4d31] mx-auto rounded-full" />
        </div>

        {/* Structured Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-[#e4d6c7] space-y-10">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative opacity-0 animate-fade-in animate-delay-200"
            >
              {/* Timeline marker */}
              <span className="absolute -left-[33px] sm:-left-[49px] top-8 w-4 h-4 rounded-full bg-[#7c4d31] ring-4 ring-white border-2 border-[#f4ece4]" />

              <div className="editorial-card overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Summary Column */}
                  <div className="lg:col-span-4 bg-[#faf7f3] border-b lg:border-b-0 lg:border-r border-[#eae1d7] p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#ebf5ee] border border-[#c6e1ce] text-[#225c39] mb-4">
                        {exp.type}
                      </span>

                      <h3 className="text-2xl font-extrabold text-[#1f1610] leading-snug">
                        {exp.role}
                      </h3>
                      <div className="text-[#7c4d31] font-bold text-base mt-1">
                        {exp.company}
                      </div>

                      <div className="mt-5 space-y-2.5 text-sm text-[#5c4d43]">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-[#8c5a3c] shrink-0" />
                          <span>{exp.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#8c5a3c] shrink-0" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Tech stack */}
                    <div className="pt-5 border-t border-[#e6dad0]">
                      <p className="text-[11px] text-[#7a695e] uppercase tracking-widest font-bold mb-3">
                        Tech Stack
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="code-chip px-2.5 py-1 rounded-md bg-white border border-[#e2d6c8] text-[#4e3e34] font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Responsibilities Column */}
                  <div className="lg:col-span-8 p-6 sm:p-8">
                    <h4 className="text-xs uppercase tracking-widest font-bold text-[#8c5a3c] mb-5">
                      Key Responsibilities &amp; Impact
                    </h4>
                    <div className="space-y-3.5">
                      {exp.responsibilities.map((r, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-[#7c4d31] mt-1 shrink-0" />
                          <p className="text-[#4e3e34] text-sm sm:text-[15px] leading-relaxed">
                            {r}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Future Milestone */}
          <div className="relative opacity-0 animate-fade-in animate-delay-400">
            <span className="absolute -left-[33px] sm:-left-[49px] top-4 w-4 h-4 rounded-full bg-[#e4d6c7] ring-4 ring-white" />
            <div className="warm-surface px-6 py-4 inline-flex items-center gap-3 text-sm text-[#5c4d43]">
              <span className="w-2 h-2 rounded-full bg-[#2f7a4d] shrink-0" />
              <span>
                Open to impactful engineering roles and collaborations — let&apos;s
                build something enduring.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
