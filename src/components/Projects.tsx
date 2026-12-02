import { Check } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "AI-CFO Analytics Dashboard",
    description:
      "Enterprise data analytics platform generating automated yearly/monthly business intelligence reports. Integrated Claude AI agent for deep data analysis, natural language querying, and insight generation. Built interactive dashboards for Budget vs Actual, Revenue summary, and Operational KPIs.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    tech: [
      "React.js",
      "Node.js",
      "Claude AI",
      "MongoDB",
      "Chart.js",
      "REST APIs",
    ],
    badge: "AI-Powered",
    badgeDot: "bg-[#6d28d9]",
    highlights: [
      "Claude AI integration",
      "Dynamic report generation",
      "Real-time KPI dashboards",
    ],
  },
  {
    title: "Deardabba – Food Delivery",
    description:
      "Scalable food delivery backend system similar to Zomato. Implemented multi-role architecture (Admin, Restaurant, Rider, Customer), real-time order tracking via Socket.io, Razorpay payment gateway integration, OTP verification, and complex relational schemas using Sequelize ORM.",
    image:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&q=80&w=800",
    tech: [
      "Node.js",
      "Express.js",
      "MySQL",
      "Sequelize",
      "Razorpay",
      "Socket.io",
      "JWT",
    ],
    badge: "Full Stack",
    badgeDot: "bg-[#7c4d31]",
    highlights: [
      "Multi-role RBAC",
      "Real-time order tracking",
      "Payment gateway",
    ],
  },
  {
    title: "Jor Shor – Music Platform",
    description:
      "Spotify-inspired music streaming backend. Features include song management, playlist CRUD, social mood-based posts, user following system, and streaming URL management. Built with a clean modular NestJS architecture using TypeORM and PostgreSQL.",
    image:
      "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?auto=format&fit=crop&q=80&w=800",
    tech: [
      "NestJS",
      "TypeORM",
      "PostgreSQL",
      "TypeScript",
      "JWT",
      "Multer",
    ],
    badge: "Backend",
    badgeDot: "bg-[#2f7a4d]",
    highlights: [
      "Modular NestJS architecture",
      "Streaming management",
      "Social features",
    ],
  },
  {
    title: "Royalty Report System",
    description:
      "Full-stack music royalty management and financial reporting platform. Automated royalty calculation engine, revenue breakdown by song/artist, data visualization dashboards, and exportable financial reports. Built with React.js frontend and NestJS backend.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    tech: [
      "React.js",
      "NestJS",
      "MongoDB",
      "Mongoose",
      "Chart.js",
      "TypeScript",
    ],
    badge: "Full Stack",
    badgeDot: "bg-[#7c4d31]",
    highlights: [
      "Automated royalty engine",
      "Financial visualization",
      "Report export",
    ],
  },
  {
    title: "Temple Booking Platform",
    description:
      "Online temple service management backend with role-based access for Admin, Priest, and Devotees. Features include ticket booking, live darshan scheduling, recorded video delivery, puja booking, donation processing, and Razorpay payment integration.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg/960px-An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg",
    tech: [
      "Node.js",
      "Express.js",
      "MySQL",
      "JWT",
      "Razorpay",
      "REST APIs",
    ],
    badge: "Backend",
    badgeDot: "bg-[#2f7a4d]",
    highlights: [
      "Live darshan scheduling",
      "Role-based access",
      "Secure payments",
    ],
  },
  {
    title: "Blue Collar Service App",
    description:
      "Workforce marketplace backend connecting service providers with customers. Features include service listings, availability scheduling, provider-customer interaction modules, wallet & transaction systems, real-time notifications via Firebase FCM, and reviews/ratings.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800",
    tech: [
      "Node.js",
      "MySQL",
      "Sequelize",
      "Firebase FCM",
      "JWT",
      "REST APIs",
    ],
    badge: "Marketplace",
    badgeDot: "bg-[#b45309]",
    highlights: [
      "Wallet system",
      "Firebase notifications",
      "Scheduling engine",
    ],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 sm:px-12 lg:px-20 bg-[#faf7f3] border-y border-[#e8dfd5] relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 opacity-0 animate-fade-in animate-delay-100">
          <p className="section-label mb-3">Portfolio</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1f1610] tracking-tight mb-4">
            Featured <span className="text-[#7c4d31]">Projects</span>
          </h2>
          <div className="w-14 h-1 bg-[#7c4d31] mx-auto rounded-full mb-5" />
          <p className="text-[#5c4d43] max-w-xl mx-auto text-base">
            A selection of real-world products I&apos;ve architected and
            delivered — from food delivery backends to AI-powered analytics
            dashboards.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="editorial-card overflow-hidden flex flex-col opacity-0 animate-fade-in group"
              style={{ animationDelay: `${150 + index * 80}ms` }}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden border-b border-[#eae1d7] shrink-0 bg-[#f4ece4]">
                <div className="absolute inset-0 bg-gradient-to-t from-[#1f1610]/20 via-transparent to-transparent z-10 pointer-events-none" />
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority={index < 3}
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                {/* Category Badge */}
                <div className="absolute top-3.5 left-3.5 z-20">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 backdrop-blur-sm border border-[#e6dad0] text-[#1f1610] shadow-xs">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${project.badgeDot}`}
                    />
                    {project.badge}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-[#1f1610] mb-2.5 group-hover:text-[#7c4d31] transition-colors">
                  {project.title}
                </h3>
                <p className="text-[#5c4d43] text-sm leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="space-y-1.5 mb-5 pt-4 border-t border-[#f0e8df]">
                  {project.highlights.map((h) => (
                    <div
                      key={h}
                      className="flex items-center gap-2 text-xs font-medium text-[#4e3e34]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#7c4d31] shrink-0" />
                      {h}
                    </div>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="code-chip px-2.5 py-1 bg-[#faf7f3] border border-[#e4d7c9] rounded-md text-[#5c3d2e] font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
