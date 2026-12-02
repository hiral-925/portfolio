"use client";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { FileText, ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = ["contact", "projects", "experience", "about"];
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActive(id);
          return;
        }
      }
      setActive("");
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-white min-h-screen text-[#1f1610] overflow-x-hidden">
      {/* ── Navbar ── */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/92 backdrop-blur-md border-b border-[#e8dfd5] py-3 shadow-[0_4px_20px_-12px_rgba(31,22,16,0.12)]"
            : "bg-white/75 backdrop-blur-sm border-b border-transparent py-4"
        }`}
      >
        <div className="px-6 sm:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            {/* Brand Logo */}
            <a
              href="#"
              className="flex items-center gap-3 group"
              onClick={() => setMenuOpen(false)}
            >
              <div className="w-9 h-9 rounded-xl bg-[#2d1d14] text-[#faf7f3] flex items-center justify-center font-bold text-sm tracking-tight shadow-sm group-hover:bg-[#5c3d2e] transition-colors">
                HT
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-base tracking-tight text-[#1f1610]">
                  Hiral Thummar
                </span>
                <span className="text-[11px] font-medium text-[#7a695e] mt-0.5">
                  Software Engineer
                </span>
              </div>
            </a>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1.5">
              {navLinks.map((link) => {
                const isActive = active === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "text-[#1f1610] bg-[#f4ece4] border border-[#e2d4c5] font-semibold"
                        : "text-[#5c4d43] hover:text-[#1f1610] hover:bg-[#faf7f3]"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <div className="w-px h-5 bg-[#e8dfd5] mx-2" />

              <a
                href="/Hiral%20Thummar.pdf"
                download="Hiral_Thummar_Resume.pdf"
                className="px-4 py-2 rounded-full text-sm font-medium text-[#5c3d2e] hover:text-[#1f1610] hover:bg-[#faf7f3] transition-all flex items-center gap-1.5"
              >
                <FileText className="w-4 h-4" />
                Resume
              </a>

              <a
                href="#contact"
                className="ml-1 btn-espresso px-5 py-2.5 rounded-full text-sm font-semibold inline-flex items-center gap-1.5 shadow-sm"
              >
                Hire Me
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2.5 rounded-xl bg-[#faf7f3] border border-[#e8dfd5] text-[#2d1d14] hover:bg-[#f4ece4] transition-colors"
              onClick={() => setMenuOpen((m) => !m)}
              aria-label="Toggle menu"
            >
              <div className="w-5 flex flex-col gap-1.5">
                <span
                  className={`block h-0.5 bg-[#2d1d14] transition-all duration-300 ${
                    menuOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 bg-[#2d1d14] transition-all duration-300 ${
                    menuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 bg-[#2d1d14] transition-all duration-300 ${
                    menuOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            menuOpen ? "max-h-96" : "max-h-0"
          }`}
        >
          <div className="px-6 py-4 space-y-1.5 border-t border-[#e8dfd5] bg-white/98 backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-sm font-medium text-[#4e3e34] hover:text-[#1f1610] hover:bg-[#faf7f3] transition-all"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/Hiral%20Thummar.pdf"
              download="Hiral_Thummar_Resume.pdf"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#5c3d2e] hover:bg-[#faf7f3] transition-all"
            >
              <FileText className="w-4 h-4" />
              Download Resume
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="block btn-espresso text-center font-semibold py-2.5 rounded-xl text-sm mt-2"
            >
              Hire Me
            </a>
          </div>
        </div>
      </nav>

      {/* ── Page sections ── */}
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>

      {/* ── Footer ── */}
      <footer className="py-10 bg-[#faf7f3] border-t border-[#e8dfd5]">
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-lg bg-[#2d1d14] text-[#faf7f3] flex items-center justify-center font-bold text-xs">
              HT
            </span>
            <p className="text-[#6b5a4e]">
              © {new Date().getFullYear()}{" "}
              <span className="text-[#1f1610] font-semibold">Hiral Thummar</span>
              . All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-[#6b5a4e]">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#e8dfd5] text-xs font-medium text-[#4e3e34]">
              <span className="w-2 h-2 rounded-full bg-[#2f7a4d]" />
              Available for hire
            </span>
            <a
              href="mailto:hiralthummar07@gmail.com"
              className="hover:text-[#5c3d2e] font-medium transition-colors"
            >
              hiralthummar07@gmail.com
            </a>
            <span className="text-[#cbbbae]">·</span>
            <a
              href="https://linkedin.com/in/hiral-thummar-585643297/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#5c3d2e] font-medium transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
