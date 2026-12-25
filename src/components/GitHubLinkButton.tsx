import { useState } from 'react';
import { Check, Github } from 'lucide-react';
import { profile } from '../data/profile';

interface GitHubLinkButtonProps {
  variant?: 'pill' | 'icon' | 'card';
  label?: string;
}

/**
 * Renders a verified GitHub anchor once profile.githubUrl is configured.
 * When null, safely exposes the GitHub username with one-click copy instead
 * of inventing an unverified profile URL.
 */
export function GitHubLinkButton({ variant = 'pill', label }: GitHubLinkButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.githubUsername);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  if (profile.githubUrl) {
    if (variant === 'icon') {
      return (
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`GitHub profile (${profile.githubUsername})`}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#FFFFFF] transition-all hover:border-[#FF7A00]/50 hover:bg-white/[0.08]"
        >
          <Github className="h-4.5 w-4.5" />
        </a>
      );
    }

    return (
      <a
        href={profile.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm font-medium text-[#FFFFFF] transition-all hover:border-[#FF7A00]/50 hover:bg-white/[0.08]"
      >
        <Github className="h-4 w-4 text-[#D8C7C5]" />
        <span>{label ?? profile.githubUsername}</span>
      </a>
    );
  }

  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={
          copied
            ? `Copied GitHub username ${profile.githubUsername}`
            : `Copy GitHub username ${profile.githubUsername}`
        }
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-[#FFFFFF] transition-all hover:border-[#FF7A00]/50 hover:bg-white/[0.08]"
      >
        {copied ? (
          <Check className="h-4.5 w-4.5 text-[#34D399]" />
        ) : (
          <Github className="h-4.5 w-4.5" />
        )}
      </button>
    );
  }

  if (variant === 'card') {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className="group glass-card flex w-full items-center justify-between gap-4 rounded-2xl p-4 text-left"
      >
        <div className="flex items-center gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#FFFFFF]">
            {copied ? (
              <Check className="h-4.5 w-4.5 text-[#34D399]" />
            ) : (
              <Github className="h-4.5 w-4.5" />
            )}
          </span>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#D8C7C5]">
              GitHub Username
            </p>
            <p className="text-sm font-medium text-[#FFFFFF]">
              {copied ? 'Username copied' : profile.githubUsername}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-[#D8C7C5]">
          {copied ? 'Copied' : 'Copy'}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm font-medium text-[#FFFFFF] transition-all hover:border-[#FF7A00]/50 hover:bg-white/[0.08]"
    >
      {copied ? (
        <Check className="h-4 w-4 text-[#34D399]" />
      ) : (
        <Github className="h-4 w-4 text-[#D8C7C5]" />
      )}
      <span>{copied ? 'Copied username' : (label ?? profile.githubUsername)}</span>
    </button>
  );
}
