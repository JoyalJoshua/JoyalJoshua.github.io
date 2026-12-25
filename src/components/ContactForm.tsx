import { useEffect, useId, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, Loader2, Mail, Send } from 'lucide-react';
import { profile } from '../data/profile';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'mailto_opened' | 'error';

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const nameId = useId();
  const emailId = useId();
  const subjectId = useId();
  const messageId = useId();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  // Keep aria-invalid and aria-describedby synchronized with CSS :user-invalid
  // plus provide a polite announcement on blur/change without making every error a live region.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== 'undefined' && CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap<Element, { interacted: boolean; blurred: boolean }>();
    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let announceTimer: number | undefined;
    let announcedField: Element | null = null;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length > 0) {
        el.setAttribute('aria-describedby', ids.join(' '));
      } else {
        el.removeAttribute('aria-describedby');
      }
    };

    const announceError = (el: HTMLInputElement | HTMLTextAreaElement) => {
      const errorId = el.dataset.error;
      if (!errorId || !announcerRef.current) return;
      const errorNode = document.getElementById(errorId);
      if (!errorNode) return;
      const labelText = el.labels?.[0]?.textContent?.replace('*', '').trim() ?? '';
      const errorText = errorNode.textContent?.trim() ?? '';
      window.clearTimeout(announceTimer);
      announcerRef.current.textContent = '';
      announcedField = el;
      announceTimer = window.setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = labelText ? `${labelText}: ${errorText}` : errorText;
        }
      }, 400);
    };

    const isFieldInvalid = (el: HTMLInputElement | HTMLTextAreaElement): boolean => {
      if (supportsUserInvalid) {
        return el.matches(':user-invalid');
      }
      return el.classList.contains('user-invalid-fallback');
    };

    const syncAria = (el: EventTarget | null, shouldAnnounce = false) => {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) return;
      const invalid = isFieldInvalid(el);

      if (invalid) {
        if (shouldAnnounce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el && announcerRef.current) {
          window.clearTimeout(announceTimer);
          announcerRef.current.textContent = '';
        }
      }
    };

    const updateFallbackClass = (el: HTMLInputElement | HTMLTextAreaElement) => {
      if (supportsUserInvalid) return;
      const valid = el.validity.valid;
      el.classList.toggle('user-invalid-fallback', !valid);
      el.classList.toggle('user-valid-fallback', valid);
    };

    // Start every field at aria-invalid="false"
    form.querySelectorAll('input, textarea').forEach((el) => syncAria(el));

    const onBlur = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(target) ?? { interacted: false, blurred: false };
        state.blurred = true;
        dirtyState.set(target, state);
        if (state.interacted) updateFallbackClass(target);
      }
      syncAria(target, true);
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(target) ?? { interacted: false, blurred: false };
        state.interacted = true;
        dirtyState.set(target, state);
        if (state.blurred) updateFallbackClass(target);
      }
      if (target.hasAttribute('aria-invalid')) {
        syncAria(target);
      }
    };

    const onInvalid = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
      if (!supportsUserInvalid) {
        dirtyState.set(target, { interacted: true, blurred: true });
        updateFallbackClass(target);
      }
      announced.add(target);
      syncAria(target);
    };

    const onReset = () => {
      window.setTimeout(() => {
        form.querySelectorAll('input, textarea').forEach((el) => {
          dirtyState.delete(el);
          el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          syncAria(el);
        });
      });
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('invalid', onInvalid, true);
    form.addEventListener('reset', onReset, true);

    return () => {
      window.clearTimeout(announceTimer);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('invalid', onInvalid, true);
      form.removeEventListener('reset', onReset, true);
    };
  }, []);

  const buildMailtoUrl = () => {
    const bodyText = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    return `mailto:${profile.email}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus('error');
      setFeedbackMessage('Please review the highlighted fields before sending.');
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');

    // If a real backend endpoint is configured in src/data/profile.ts, submit directly
    if (profile.contactFormEndpoint) {
      try {
        const response = await fetch(profile.contactFormEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        setStatus('success');
        setFeedbackMessage('Your message has been sent successfully. Thank you for reaching out!');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        form.reset();
        return;
      } catch {
        setStatus('error');
        setFeedbackMessage(
          `Direct submission could not be completed. Please email ${profile.email} directly instead.`,
        );
        return;
      }
    }

    // Honest mailto fallback when no backend endpoint is configured
    const mailtoUrl = buildMailtoUrl();
    window.location.href = mailtoUrl;
    setStatus('mailto_opened');
    setFeedbackMessage(
      `Opened your email client with a pre-filled draft to ${profile.email}. If nothing opened, use the direct email link below.`,
    );
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="glass-panel relative rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-8"
      noValidate
    >
      {/* Single polite live region for screen-reader error announcements */}
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/8 pb-5">
        <div>
          <h3 className="font-display text-xl font-semibold text-[#FFFFFF]">Send a Message</h3>
          <p className="mt-1 text-xs leading-relaxed text-[#D8C7C5]">
            {profile.contactFormEndpoint
              ? 'Messages are submitted securely to the configured contact endpoint.'
              : 'No backend email service is connected yet — submitting prepares a pre-filled draft in your email app.'}
          </p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#FFB300]">
          <Mail className="h-4.5 w-4.5" aria-hidden="true" />
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Name */}
        <div className="flex flex-col">
          <label htmlFor={nameId} className="mb-1.5 text-sm font-medium text-[#E4E4E7]">
            Name{' '}
            <span className="text-[#FFB300]" aria-hidden="true">
              *
            </span>
          </label>
          <span id={`${nameId}-hint`} className="mb-2 text-xs text-[#D8C7C5]">
            At least 2 characters.
          </span>
          <input
            id={nameId}
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-describedby={`${nameId}-hint`}
            data-error={`${nameId}-error`}
            className="portfolio-input"
          />
          <div id={`${nameId}-error`} className="field-error-msg">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Error: Enter your name (at least 2 characters).</span>
          </div>
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label htmlFor={emailId} className="mb-1.5 text-sm font-medium text-[#E4E4E7]">
            Email{' '}
            <span className="text-[#FFB300]" aria-hidden="true">
              *
            </span>
          </label>
          <span id={`${emailId}-hint`} className="mb-2 text-xs text-[#D8C7C5]">
            Format: you@example.com
          </span>
          <input
            id={emailId}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-describedby={`${emailId}-hint`}
            data-error={`${emailId}-error`}
            className="portfolio-input"
          />
          <div id={`${emailId}-error`} className="field-error-msg">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Error: Enter a valid email address like you@example.com.</span>
          </div>
        </div>
      </div>

      {/* Subject */}
      <div className="mt-5 flex flex-col">
        <label htmlFor={subjectId} className="mb-1.5 text-sm font-medium text-[#E4E4E7]">
          Subject{' '}
          <span className="text-[#FFB300]" aria-hidden="true">
            *
          </span>
        </label>
        <span id={`${subjectId}-hint`} className="mb-2 text-xs text-[#D8C7C5]">
          Briefly describe what this is about.
        </span>
        <input
          id={subjectId}
          name="subject"
          type="text"
          required
          minLength={3}
          placeholder="Project collaboration, idea, or question"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-describedby={`${subjectId}-hint`}
          data-error={`${subjectId}-error`}
          className="portfolio-input"
        />
        <div id={`${subjectId}-error`} className="field-error-msg">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Error: Enter a subject (at least 3 characters).</span>
        </div>
      </div>

      {/* Message */}
      <div className="mt-5 flex flex-col">
        <label htmlFor={messageId} className="mb-1.5 text-sm font-medium text-[#E4E4E7]">
          Message{' '}
          <span className="text-[#FFB300]" aria-hidden="true">
            *
          </span>
        </label>
        <span id={`${messageId}-hint`} className="mb-2 text-xs text-[#D8C7C5]">
          Minimum 10 characters.
        </span>
        <textarea
          id={messageId}
          name="message"
          rows={5}
          required
          minLength={10}
          placeholder="Tell me about your idea, project, or message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-describedby={`${messageId}-hint`}
          data-error={`${messageId}-error`}
          className="portfolio-input resize-y"
        />
        <div id={`${messageId}-error`} className="field-error-msg">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Error: Please enter a message of at least 10 characters.</span>
        </div>
      </div>

      {/* Submit feedback */}
      {feedbackMessage && (
        <div
          role={status === 'error' ? 'alert' : 'status'}
          className={`mt-5 flex items-start gap-2.5 rounded-2xl border p-3.5 text-sm ${
            status === 'error'
              ? 'border-red-400/30 bg-red-500/10 text-red-200'
              : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
          }`}
        >
          {status === 'error' ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <div className="space-y-1.5">
            <p>{feedbackMessage}</p>
            {status === 'mailto_opened' && (
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium underline underline-offset-4 hover:text-white"
              >
                <span>Open email link directly</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      )}

      {/* Submit controls */}
      <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF7A00] to-[#FF2A12] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_34px_rgba(255,122,0,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_42px_rgba(255,122,0,0.45)] disabled:cursor-not-allowed disabled:opacity-65"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{profile.contactFormEndpoint ? 'Send Message' : 'Prepare Email Draft'}</span>
            </>
          )}
        </button>

        <a
          href={`mailto:${profile.email}`}
          className="inline-flex min-h-[44px] items-center justify-center break-all text-center text-xs font-medium text-[#D8C7C5] underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:underline sm:text-left"
        >
          Or email {profile.email}
        </a>
      </div>
    </form>
  );
}
