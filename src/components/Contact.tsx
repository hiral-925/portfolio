"use client";
import React, { useState } from "react";
import {
  Mail,
  MapPin,
  Send,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const LinkedinIcon = () => (
  <svg
    className="w-5 h-5"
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
);

const contactInfo = [
  {
    icon: <Mail className="w-5 h-5" />,
    label: "Email",
    value: "hiralthummar07@gmail.com",
    href: "mailto:hiralthummar07@gmail.com",
  },
  {
    icon: <LinkedinIcon />,
    label: "LinkedIn",
    value: "linkedin.com/in/hiral-thummar",
    href: "https://linkedin.com/in/hiral-thummar-585643297/",
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    label: "Location",
    value: "Gujarat, India",
    href: null,
  },
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");
  const nameRef = React.useRef<HTMLInputElement>(null);
  const emailRef = React.useRef<HTMLInputElement>(null);
  const subjectRef = React.useRef<HTMLInputElement>(null);
  const msgRef = React.useRef<HTMLTextAreaElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nameRef.current?.value,
          email: emailRef.current?.value,
          subject: subjectRef.current?.value,
          message: msgRef.current?.value,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send.");
      setStatus("sent");
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 sm:px-12 lg:px-20 bg-white relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 opacity-0 animate-fade-in animate-delay-100">
          <p className="section-label mb-3">Contact</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1f1610] tracking-tight mb-4">
            Let&apos;s <span className="text-[#7c4d31]">Work Together</span>
          </h2>
          <div className="w-14 h-1 bg-[#7c4d31] mx-auto rounded-full mb-5" />
          <p className="text-[#5c4d43] text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            I&apos;m currently open to freelance projects, full-time roles, and
            meaningful collaborations. Have an idea or role in mind? Let&apos;s
            connect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left column — contact info */}
          <div className="lg:col-span-2 space-y-6 opacity-0 animate-fade-in-left animate-delay-200">
            <div className="editorial-card p-7">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#f4ece4] border border-[#e2d4c5] flex items-center justify-center text-[#5c3d2e]">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[#1f1610] font-bold text-lg">
                    Get in Touch
                  </h3>
                  <p className="text-[#7a695e] text-sm">
                    Typically replies within 24 hours
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {contactInfo.map((info) => (
                  <div key={info.label} className="group">
                    {info.href ? (
                      <a
                        href={info.href}
                        target={
                          info.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel="noreferrer"
                        className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#faf7f3] transition-colors"
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#faf7f3] border border-[#e6dad0] group-hover:border-[#7c4d31] text-[#5c3d2e] flex items-center justify-center transition-colors shrink-0">
                          {info.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[#7a695e] text-[11px] uppercase tracking-wider font-semibold">
                            {info.label}
                          </p>
                          <p className="text-[#1f1610] text-sm font-medium group-hover:text-[#7c4d31] transition-colors truncate">
                            {info.value}
                          </p>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 p-3 rounded-xl">
                        <div className="w-10 h-10 rounded-xl bg-[#faf7f3] border border-[#e6dad0] text-[#5c3d2e] flex items-center justify-center shrink-0">
                          {info.icon}
                        </div>
                        <div>
                          <p className="text-[#7a695e] text-[11px] uppercase tracking-wider font-semibold">
                            {info.label}
                          </p>
                          <p className="text-[#1f1610] text-sm font-medium">
                            {info.value}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Availability status */}
            <div className="warm-surface p-5 flex items-center gap-4">
              <div className="relative shrink-0">
                <div className="w-3.5 h-3.5 rounded-full bg-[#2f7a4d]" />
                <div className="absolute inset-0 rounded-full bg-[#2f7a4d]/40 animate-ping" />
              </div>
              <div>
                <p className="text-[#1f1610] font-semibold text-sm">
                  Available Now
                </p>
                <p className="text-[#6b5a4e] text-xs mt-0.5">
                  Open to full-time &amp; freelance opportunities
                </p>
              </div>
            </div>
          </div>

          {/* Right column — form */}
          <div className="lg:col-span-3 opacity-0 animate-fade-in-right animate-delay-300">
            <div className="editorial-card p-8">
              <h3 className="text-xl font-bold text-[#1f1610] mb-6 flex items-center gap-2.5">
                <Send className="w-5 h-5 text-[#7c4d31]" />
                Send a Message
              </h3>

              {status === "sent" ? (
                <div className="text-center py-12">
                  <div className="w-14 h-14 rounded-2xl bg-[#ebf5ee] border border-[#c6e1ce] text-[#225c39] flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-2xl font-bold text-[#1f1610] mb-2">
                    Message Sent
                  </h4>
                  <p className="text-[#5c4d43] max-w-md mx-auto text-sm leading-relaxed">
                    Thanks for reaching out! I&apos;ll get back to you within 24
                    hours. Check your inbox for a confirmation email as well.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 btn-outline-brown px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="block text-xs text-[#6b5a4e] uppercase tracking-wider font-semibold"
                      >
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        ref={nameRef}
                        required
                        className="w-full bg-[#faf7f3] border border-[#dfd3c6] rounded-xl px-4 py-3 text-[#1f1610] placeholder-[#9c8b7d] transition-all text-sm"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="block text-xs text-[#6b5a4e] uppercase tracking-wider font-semibold"
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        ref={emailRef}
                        required
                        className="w-full bg-[#faf7f3] border border-[#dfd3c6] rounded-xl px-4 py-3 text-[#1f1610] placeholder-[#9c8b7d] transition-all text-sm"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="subject"
                      className="block text-xs text-[#6b5a4e] uppercase tracking-wider font-semibold"
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      ref={subjectRef}
                      className="w-full bg-[#faf7f3] border border-[#dfd3c6] rounded-xl px-4 py-3 text-[#1f1610] placeholder-[#9c8b7d] transition-all text-sm"
                      placeholder="Project Inquiry / Collaboration / Job Opportunity"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className="block text-xs text-[#6b5a4e] uppercase tracking-wider font-semibold"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      ref={msgRef}
                      rows={5}
                      required
                      className="w-full bg-[#faf7f3] border border-[#dfd3c6] rounded-xl px-4 py-3 text-[#1f1610] placeholder-[#9c8b7d] transition-all resize-none text-sm"
                      placeholder="Tell me about your project, timeline, and what you're looking for..."
                    />
                  </div>

                  {/* Error message */}
                  {status === "error" && (
                    <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#fef2f2] border border-[#fecaca] text-[#991b1b] text-sm">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full btn-espresso font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
                  >
                    {status === "sending" ? (
                      <>
                        <svg
                          className="w-4 h-4 animate-spin"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v8H4z"
                          />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
