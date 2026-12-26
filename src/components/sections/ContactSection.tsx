import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface ContactSectionProps {
  onOpenResume: () => void;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "unconfigured"; message: string }
  | { status: "error"; message: string };

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const { email, githubUrl, githubUsername, linkedinUrl, location } =
    portfolioConfig.social;
  const { resumeUrl } = portfolioConfig.identity;

  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [copied, setCopied] = useState(false);
  const [checkingResume, setCheckingResume] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  const handleCopyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleResumeAction = async () => {
    setCheckingResume(true);
    try {
      const res = await fetch(resumeUrl, { method: "HEAD" });
      const contentType = res.headers.get("content-type") ?? "";
      if (res.ok && contentType.includes("pdf")) {
        const anchor = document.createElement("a");
        anchor.href = resumeUrl;
        anchor.download = "Pratik Samanta Resume.pdf";
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        return;
      }
    } catch {
      // Fall back to interactive resume preview modal
    } finally {
      setCheckingResume(false);
    }
    onOpenResume();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setSubmitState({
        status: "error",
        message: "Please fill in your name, email address, and message.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setSubmitState({
        status: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject || `Portfolio inquiry from ${trimmedName}`,
          message: trimmedMessage,
          website,
        }),
      });

      const payload = (await res.json().catch(() => null)) as {
        code?: string;
        error?: string;
        message?: string;
      } | null;

      if (res.ok) {
        setSubmitState({
          status: "success",
          message:
            payload?.message ??
            "Message delivered. Thank you for reaching out — I will respond soon.",
        });
        setName("");
        setSenderEmail("");
        setSubject("");
        setMessage("");
        return;
      }

      if (res.status === 503 || payload?.code === "SERVICE_UNCONFIGURED") {
        setSubmitState({
          status: "unconfigured",
          message:
            payload?.error ??
            "Direct email dispatch is not yet configured on this server. Please email me directly using the address alongside this form.",
        });
        return;
      }

      setSubmitState({
        status: "error",
        message:
          payload?.error ??
          "Could not send your message right now. Please try again or reach out directly via email.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while sending your message. Please use the direct email link alongside this form.",
      });
    }
  };

  const mailtoFallback = email
    ? `mailto:${email}?subject=${encodeURIComponent(
        subject.trim() || "Hello Pratik"
      )}&body=${encodeURIComponent(message.trim())}`
    : undefined;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-24 sm:py-28 border-t border-white/[0.06] bg-[#050807]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div id="contact-heading">
          <SectionHeader
            eyebrow="CONTACT"
            title="LET'S CREATE SOMETHING MEANINGFUL."
            subtitle="Open to Software Engineering internships, AI/ML collaborations, research discussions, and ambitious product builds."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Direct contact info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0a0f0d] p-6 sm:p-7 space-y-6">
              <div>
                <p className="font-mono text-xs text-lime-300/90 tracking-wider mb-1.5">
                  AVAILABILITY
                </p>
                <p className="text-base font-medium text-white">
                  {portfolioConfig.identity.availabilityStatus}
                </p>
                <p className="text-sm text-zinc-400 mt-1">
                  Based in {location} · Remote & hybrid friendly
                </p>
              </div>

              {email && (
                <div className="pt-5 border-t border-white/[0.07]">
                  <p className="font-mono text-xs text-zinc-400 mb-2">
                    DIRECT EMAIL
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={`mailto:${email}`}
                      className="inline-flex items-center gap-2 text-sm sm:text-base font-mono text-white hover:text-lime-300 transition-colors break-all"
                    >
                      <Mail className="w-4 h-4 shrink-0 text-lime-300" />
                      {email}
                    </a>
                    <button
                      type="button"
                      onClick={() => void handleCopyEmail()}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.03] font-mono text-[11px] text-zinc-300 hover:border-lime-400/40 hover:text-lime-200 transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-lime-300" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="pt-5 border-t border-white/[0.07] space-y-3">
                <p className="font-mono text-xs text-zinc-400">
                  PROFILES & DOCUMENTS
                </p>

                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-zinc-200 hover:border-lime-400/35 hover:text-white transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-lime-300" />
                    GitHub · @{githubUsername}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500" />
                </a>

                {linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-zinc-200 hover:border-lime-400/35 hover:text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Linkedin className="w-4 h-4 text-lime-300" />
                      LinkedIn
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-zinc-500" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => void handleResumeAction()}
                  disabled={checkingResume}
                  className="w-full flex items-center justify-between rounded-xl border border-lime-400/35 bg-lime-400/10 px-4 py-3 text-sm font-medium text-lime-100 hover:bg-lime-400/20 transition-colors disabled:opacity-60"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <FileDown className="w-4 h-4 text-lime-300" />
                    {checkingResume ? "Checking resume..." : "Download Resume"}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-lime-300" />
                </button>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0a0f0d] p-6 sm:p-8">
              {submitState.status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#39ff14]/50 bg-[#39ff14]/15 text-[#39ff14]"
                  >
                    <Check className="w-7 h-7" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white">
                    Message Received
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 max-w-md mx-auto">
                    {submitState.message}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitState({ status: "idle" })}
                    className="mt-6 px-4 py-2 rounded-lg border border-white/15 text-sm text-zinc-200 hover:border-lime-400/40 transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-5">
                  {/* Honeypot field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs text-zinc-300 mb-2"
                      >
                        Name <span className="text-lime-300">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-white/10 bg-[#050807] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-lime-400/60 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs text-zinc-300 mb-2"
                      >
                        Email <span className="text-lime-300">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-white/10 bg-[#050807] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-lime-400/60 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono text-xs text-zinc-300 mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Project collaboration, internship, or inquiry"
                      className="w-full rounded-xl border border-white/10 bg-[#050807] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-lime-400/60 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs text-zinc-300 mb-2"
                    >
                      Message <span className="text-lime-300">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about what you're building or how I can help..."
                      className="w-full rounded-xl border border-white/10 bg-[#050807] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-lime-400/60 transition-colors resize-y"
                    />
                  </div>

                  {(submitState.status === "error" ||
                    submitState.status === "unconfigured") && (
                    <div
                      role="alert"
                      className={`rounded-xl border px-4 py-3 text-sm flex items-start gap-2.5 ${
                        submitState.status === "unconfigured"
                          ? "border-amber-400/35 bg-amber-500/10 text-amber-100"
                          : "border-red-400/35 bg-red-500/10 text-red-100"
                      }`}
                    >
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <div className="space-y-1.5">
                        <p>{submitState.message}</p>
                        {mailtoFallback &&
                          submitState.status === "unconfigured" && (
                            <a
                              href={mailtoFallback}
                              className="inline-flex items-center gap-1 font-mono text-xs underline underline-offset-4 hover:text-white"
                            >
                              Open in your email app
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-zinc-400">
                      Messages are dispatched server-side via{" "}
                      <code className="font-mono text-zinc-300">
                        /api/contact
                      </code>
                      .
                    </p>
                    <button
                      type="submit"
                      disabled={submitState.status === "submitting"}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#39ff14] px-6 py-3 text-sm font-semibold text-[#050807] hover:bg-lime-300 transition-colors disabled:opacity-60"
                    >
                      <Send className="w-4 h-4" />
                      {submitState.status === "submitting"
                        ? "Sending..."
                        : "Send Message"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
