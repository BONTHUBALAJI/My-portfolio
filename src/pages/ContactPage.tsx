import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '@/config/profile';
import { PlaceholderBadge } from '@/components/common/PlaceholderBadge';
import { PageTransition } from '@/components/layout/PageTransition';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setFeedback('Please fill in your name, email address, and message.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      setStatus('error');
      setFeedback('Please provide a valid email address.');
      return;
    }

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
    if (endpoint && typeof endpoint === 'string' && endpoint.trim().length > 0) {
      setStatus('submitting');
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, subject, message }),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus('success');
        setFeedback('Your message has been delivered. Thank you for reaching out!');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } catch {
        setStatus('error');
        setFeedback('Could not reach the configured form endpoint. Please use direct email below.');
      }
      return;
    }

    const mailtoSubject = encodeURIComponent(
      subject.trim() ? `[Portfolio] ${subject.trim()}` : `Hello from ${name.trim()}`
    );
    const mailtoBody = encodeURIComponent(
      `${message.trim()}\n\n—\nFrom: ${name.trim()} (${email.trim()})`
    );
    window.location.href = `mailto:${PROFILE.email.value}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setStatus('success');
    setFeedback(
      `Opened your email client addressed to ${PROFILE.email.value} with your validated message.`
    );
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <header className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-electric">Contact</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-primary-ink sm:text-5xl">
            Start a Conversation
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-ink sm:text-base">
            Have an interesting idea, research discussion, or engineering collaboration in mind?
            Reach out directly below.
          </p>
        </header>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="surface-card rounded-2xl p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-electric">
                <Mail className="h-4 w-4" />
                Email
              </div>
              <p className="mt-2 break-all text-sm font-medium text-primary-ink">
                {PROFILE.email.value}
              </p>
              <div className="mt-3 flex gap-2">
                <a
                  href={`mailto:${PROFILE.email.value}`}
                  className="rounded-lg border border-subtle px-3 py-1.5 text-xs font-medium text-primary-ink hover:border-strong"
                >
                  Open Mail App
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-subtle px-3 py-1.5 text-xs text-muted-ink hover:border-strong hover:text-primary-ink"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-electric">
                <Github className="h-4 w-4" />
                GitHub
              </div>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary-ink hover:text-electric"
              >
                github.com/{PROFILE.githubUsername}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="surface-card rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-mono text-xs text-electric">
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </span>
                {PROFILE.linkedin.isPlaceholder && (
                  <PlaceholderBadge note={PROFILE.linkedin.placeholderNote} />
                )}
              </div>
              <a
                href={PROFILE.linkedin.value}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 break-all text-sm font-medium text-primary-ink hover:text-electric"
              >
                {PROFILE.linkedin.isPlaceholder ? 'Configure LinkedIn URL' : PROFILE.linkedin.value}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="surface-card rounded-2xl p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-electric">
                <MapPin className="h-4 w-4" />
                Location
              </div>
              <p className="mt-2 text-sm font-medium text-primary-ink">{PROFILE.location}</p>
              <p className="mt-1 text-xs text-muted-ink">
                Hometown: {PROFILE.hometown} · {PROFILE.college}
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="surface-card space-y-4 rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs text-muted-ink">
                <span className="font-mono uppercase tracking-wider">Name *</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-subtle bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-primary-ink focus:border-electric focus:outline-none"
                />
              </label>

              <label className="block text-xs text-muted-ink">
                <span className="font-mono uppercase tracking-wider">Email *</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="mt-1.5 w-full rounded-xl border border-subtle bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-primary-ink focus:border-electric focus:outline-none"
                />
              </label>
            </div>

            <label className="block text-xs text-muted-ink">
              <span className="font-mono uppercase tracking-wider">Subject</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Research, collaboration, or engineering inquiry"
                className="mt-1.5 w-full rounded-xl border border-subtle bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-primary-ink focus:border-electric focus:outline-none"
              />
            </label>

            <label className="block text-xs text-muted-ink">
              <span className="font-mono uppercase tracking-wider">Message *</span>
              <textarea
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share what you'd like to discuss or build..."
                className="mt-1.5 w-full rounded-xl border border-subtle bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-primary-ink focus:border-electric focus:outline-none"
              />
            </label>

            {status === 'error' && (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
                {feedback}
              </div>
            )}

            {status === 'success' && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
                {feedback}
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex items-center gap-2 rounded-xl bg-electric px-5 py-3 text-sm font-medium text-white transition hover:bg-electric-deep disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </PageTransition>
  );
}
