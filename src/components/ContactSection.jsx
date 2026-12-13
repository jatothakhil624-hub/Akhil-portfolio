import { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import SocialIcons from "./SocialIcons";

export default function ContactSection() {
  const { profile } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [statusNote, setStatusNote] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    botcheck: "",
  });

  const accessKey =
    import.meta.env.VITE_WEB3FORMS_KEY || profile.web3formsAccessKey || "";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.botcheck) return;
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    if (!accessKey) {
      setStatus("error");
      setStatusNote(
        `Direct delivery is almost ready — add your free Web3Forms Access Key from web3forms.com for ${profile.email} (set VITE_WEB3FORMS_KEY in .env or web3formsAccessKey in portfolioData.js).`
      );
      return;
    }

    setStatus("sending");
    setStatusNote("");

    const emailSubject = form.subject.trim()
      ? `${form.subject.trim()} — from ${form.name.trim()}`
      : `New Portfolio Message from ${form.name.trim()}`;

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          from_name: "Jatoth Akhil Portfolio",
          name: form.name.trim(),
          email: form.email.trim(),
          replyto: form.email.trim(),
          subject: emailSubject,
          message: form.message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to send message.");
      }

      setStatus("sent");
      setStatusNote(
        `Message sent directly to ${profile.email}! Thank you for reaching out.`
      );
      setForm({ name: "", email: "", subject: "", message: "", botcheck: "" });
    } catch (err) {
      setStatus("error");
      setStatusNote(
        err?.message ||
          `Could not deliver automatically right now. Please email ${profile.email} directly.`
      );
    }
  };

  return (
    <section
      id="contact"
      className="studio-section-glow relative border-t border-pink-500/15 py-20 sm:py-28 print:hidden"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Centered Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center gap-2.5">
            <Mail className="h-6 w-6 text-[#FFD400]" />
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Get In Touch
            </h2>
          </div>
          <div className="mx-auto mt-3 h-[3px] w-28 rounded-full bg-gradient-to-r from-[#d90b91] to-[#FFD400]" />
          <p className="mx-auto mt-4 max-w-xl text-sm text-pink-100/75">
            Open to full-stack internships, developer roles, and project collaborations. Reach out directly or send a message below.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Contact Information Card */}
          <div className="lg:col-span-5">
            <div className="studio-card flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FFD400]">
                      Direct Channels
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">
                      Contact Information
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Available
                  </span>
                </div>

                <div className="mt-5 space-y-3.5">
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/25 p-3 sm:gap-3 sm:p-3.5">
                    <a
                      href={`mailto:${profile.email}`}
                      className="flex min-w-0 items-center gap-2.5 sm:gap-3"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-pink-400/25 bg-pink-500/10 text-[#FFD400]">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-pink-200/60">
                          Email
                        </p>
                        <p className="truncate text-xs font-semibold text-white transition hover:text-[#FFD400] sm:text-sm">
                          {profile.email}
                        </p>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-pink-400/35 bg-pink-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:border-[#FFD400] hover:text-[#FFD400] sm:px-3 sm:text-xs"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={profile.phoneHref}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/25 p-3.5 transition hover:border-pink-400/40"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-pink-400/25 bg-pink-500/10 text-[#FFD400]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-pink-200/60">
                        Phone
                      </p>
                      <p className="text-sm font-semibold text-white">
                        {profile.phone}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/25 p-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-pink-400/25 bg-pink-500/10 text-[#FFD400]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-pink-200/60">
                        Location
                      </p>
                      <p className="text-sm font-semibold text-white">
                        {profile.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-pink-200/65">
                  Connect Online
                </p>
                <SocialIcons size="sm" />
              </div>
            </div>
          </div>

          {/* Right Column: Direct Background Email Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="studio-card flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-pink-400/25 bg-pink-500/10 text-[#FFD400]">
                    <MessageSquare className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      Send a Message
                    </h3>
                    <p className="text-xs text-pink-100/65">
                      Sent directly to {profile.email}.
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-pink-200/70">
                  <Clock className="h-3.5 w-3.5 text-[#FFD400]" />
                  Replies within 24h
                </span>
              </div>

              {/* Hidden spam botcheck */}
              <input
                type="checkbox"
                name="botcheck"
                checked={Boolean(form.botcheck)}
                onChange={(e) =>
                  setForm((f) => ({ ...f, botcheck: e.target.checked ? "1" : "" }))
                }
                className="hidden"
                aria-hidden="true"
              />

              <div className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-pink-100/80"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-pink-400/25 bg-[#120412]/80 px-4 py-2.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#FFD400]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-pink-100/80"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-pink-400/25 bg-[#120412]/80 px-4 py-2.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#FFD400]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-pink-100/80"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    placeholder="Full-Stack Role / Internship / Project Collaboration"
                    className="w-full rounded-xl border border-pink-400/25 bg-[#120412]/80 px-4 py-2.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#FFD400]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-pink-100/80"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Tell me about the opportunity or what you'd like to build..."
                    className="w-full resize-none rounded-xl border border-pink-400/25 bg-[#120412]/80 px-4 py-2.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#FFD400]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
              {status === "sent" && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{statusNote}</span>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-center gap-2 rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-200">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{statusNote}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#FFD400] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#1a0418] shadow-lg shadow-amber-500/20 transition hover:bg-[#ffe14d] disabled:cursor-not-allowed disabled:opacity-70 sm:text-sm"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>

                <p className="text-xs text-pink-100/55">
                  Or email{" "}
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-pink-200 underline decoration-pink-400/40 hover:text-[#FFD400]"
                  >
                    {profile.email}
                  </a>
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
