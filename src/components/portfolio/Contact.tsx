import React, { useState } from 'react';
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  Send,
  CheckCircle2,
  MapPin,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Status =
  | { type: 'idle' }
  | { type: 'loading' }
  | { type: 'success'; message: string }
  | { type: 'warning'; message: string }
  | { type: 'error'; message: string };

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ type: 'idle' });

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length < 10)
      e.message = 'Message should be at least 10 characters';
    return e;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus({ type: 'loading' });

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: {
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        },
      });

      // Network / invocation error
      if (error) {
        // Try to surface the function's own error body if available
        const serverMsg =
          (data as { error?: string } | null)?.error ||
          error.message ||
          'Failed to reach the email service. Please try again.';
        setStatus({ type: 'error', message: serverMsg });
        return;
      }

      const payload = data as {
        success?: boolean;
        emailSent?: boolean;
        configRequired?: boolean;
        error?: string;
        note?: string;
      } | null;

      if (payload?.success && payload.emailSent) {
        setStatus({
          type: 'success',
          message:
            payload.note ?? 'Your message has been delivered to tahakhan@gmail.com.',
        });
        setForm({ name: '', email: '', message: '' });
      } else if (payload?.configRequired) {
        setStatus({
          type: 'warning',
          message:
            'Email delivery is not yet configured. Please email tahakhan@gmail.com directly, or ask the site owner to add a RESEND_API_KEY secret.',
        });
      } else {
        setStatus({
          type: 'error',
          message:
            payload?.error ??
            'Something went wrong while sending your message. Please try again.',
        });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unexpected error while sending your message.',
      });
    }
  };

  const contacts = [
    {
      icon: Mail,
      label: 'Email',
      value: 'tahakhan@gmail.com',
      href: 'mailto:tahakhan@gmail.com',
      color: 'text-blue-400',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+92 319 0150792',
      href: 'tel:+923190150792',
      color: 'text-emerald-400',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'tahakhan915',
      href: 'https://github.com/tahakhan915',
      color: 'text-slate-200',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'muhammad-taha',
      href: 'https://www.linkedin.com/in/muhammad-taha-91a511223',
      color: 'text-cyan-400',
    },
  ];

  const isLoading = status.type === 'loading';

  return (
    <section id="contact" className="py-24 px-6 relative bg-slate-950/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-400 font-mono text-sm mb-3">{'// 04. get in touch'}</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Let's <span className="text-emerald-400">Connect</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full mt-6" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact cards */}
          <div className="space-y-4">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">Contact Information</h3>
              <p className="text-slate-400">
                Feel free to reach out through any of these channels. I'll respond as soon as
                possible.
              </p>
            </div>

            <div className="flex items-center gap-3 text-slate-400 mb-5">
              <MapPin className="w-5 h-5 text-emerald-400" />
              <span>Based in Pakistan</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {contacts.map((c) => {
                const Icon = c.icon;
                return (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="group bg-slate-900/60 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:border-blue-500/50 hover:-translate-y-1 transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-11 h-11 rounded-lg bg-slate-800 flex items-center justify-center ${c.color} group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-slate-500 uppercase font-mono mb-1">
                          {c.label}
                        </p>
                        <p className="text-white text-sm font-medium truncate">{c.value}</p>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="mt-6 p-6 bg-gradient-to-br from-blue-500/10 to-emerald-500/10 border border-blue-500/20 rounded-xl">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                <h4 className="text-white font-semibold">Currently Available</h4>
              </div>
              <p className="text-slate-400 text-sm">
                I'm open to freelance projects, full-time positions, and interesting
                collaborations.
              </p>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-slate-900/60 backdrop-blur-sm border border-white/10 rounded-2xl p-8 space-y-5"
          >
            <h3 className="text-2xl font-bold text-white mb-2">Send a Message</h3>
            <p className="text-slate-400 text-sm -mt-2">
              Delivered straight to{' '}
              <span className="text-blue-400 font-mono">tahakhan@gmail.com</span>
            </p>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Your Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                disabled={isLoading}
                className="w-full px-4 py-3 bg-slate-800/80 border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors disabled:opacity-60"
                placeholder="John Doe"
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                disabled={isLoading}
                className="w-full px-4 py-3 bg-slate-800/80 border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors disabled:opacity-60"
                placeholder="you@example.com"
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
              <textarea
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                disabled={isLoading}
                className="w-full px-4 py-3 bg-slate-800/80 border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none disabled:opacity-60"
                placeholder="Tell me about your project..."
              />
              {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
            </div>

            {/* Status banner */}
            {status.type === 'success' && (
              <div className="flex items-start gap-3 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-emerald-300 font-medium text-sm">Message sent!</p>
                  <p className="text-emerald-400/80 text-xs mt-0.5">{status.message}</p>
                </div>
              </div>
            )}
            {status.type === 'warning' && (
              <div className="flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-amber-300 font-medium text-sm">Email service not configured</p>
                  <p className="text-amber-400/80 text-xs mt-0.5">{status.message}</p>
                </div>
              </div>
            )}
            {status.type === 'error' && (
              <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-red-300 font-medium text-sm">Could not send message</p>
                  <p className="text-red-400/80 text-xs mt-0.5">{status.message}</p>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full px-6 py-3.5 bg-gradient-to-r from-blue-500 to-emerald-500 text-white rounded-lg font-medium hover:shadow-xl hover:shadow-blue-500/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
